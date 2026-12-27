import { readFileSync, writeFileSync } from 'node:fs';

const src = new URL('../src/lib/tokens/tokens.json', import.meta.url);
const out = new URL('../src/lib/tokens/tokens.css', import.meta.url);
const tokens = JSON.parse(readFileSync(src, 'utf8'));

const isToken = (node) => node && typeof node === 'object' && '$value' in node;

function lookup(path) {
  const node = path.split('.').reduce((n, key) => n?.[key], tokens);
  if (!isToken(node)) throw new Error(`Unknown token reference {${path}}`);
  return node;
}

// Resolves a token (following {references}) to a literal value, applying alpha.
function resolve(node) {
  const ref = typeof node.$value === 'string' && node.$value.match(/^\{(.+)\}$/);
  let value = ref ? resolve(lookup(ref[1])) : node.$value;
  // Font family lists: quote names with spaces, e.g. "Cormorant Garamond", serif.
  if (Array.isArray(value)) value = value.map((f) => (/\s/.test(f) ? `"${f}"` : f)).join(', ');
  const alpha = node.$extensions?.alpha;
  if (alpha != null && /^#[0-9a-f]{6}$/i.test(value)) {
    value += Math.round(alpha * 255).toString(16).padStart(2, '0');
  }
  return value;
}

// Resolves one field of a composite token (e.g. a typography fontSize).
const resolveField = (value) => resolve({ $value: value });

// Visits every token under `group`, passing its dashed name (e.g. "opus-lux-maxima") and its own key.
function walk(group, visit, prefix = []) {
  for (const [key, node] of Object.entries(group)) {
    if (key.startsWith('$')) continue;
    if (isToken(node)) visit([...prefix, key].join('-'), node, key);
    else walk(node, visit, [...prefix, key]);
  }
}

const theme = [];
const root = [];

for (const section of ['primitive', 'role']) {
  theme.push(`  /* ${section} */`);
  walk(tokens[section], (name, node, key) => {
    if (node.$type === 'color') theme.push(`  --color-${name}: ${resolve(node)};`);
    // Typefaces become Tailwind font-<key> classes, e.g. font-jost.
    else if (node.$type === 'fontFamily') theme.push(`  --font-${key}: ${resolve(node)};`);
    else if (node.$type === 'typography') {
      // Typography roles become Tailwind text-<key> classes, e.g. text-caput.
      const { fontSize, lineHeight } = node.$value;
      theme.push(`  --text-${key}: ${resolveField(fontSize)};`);
      if (lineHeight != null) theme.push(`  --text-${key}--line-height: ${resolveField(lineHeight)};`);
    } else root.push(`  --${name}: ${resolve(node)};`);
  });
}

theme.push();
// Hover switches: a resting value and a hover value, as --color-<name> and --color-<name>-hover.
walk(tokens.state, (name, node) => {
  const rest = resolve(lookup(node.$value.rest.slice(1, -1)));
  const hover = resolve(lookup(node.$value.hover.slice(1, -1)));
  theme.push(`  --color-${name}: ${rest};`);
  theme.push(`  --color-${name}-hover: ${hover};`);
});

walk(tokens.pair, (name, node) => {
  const light = resolve(lookup(node.$value.light.slice(1, -1)));
  const dark = resolve(lookup(node.$value.dark.slice(1, -1)));
  theme.push(`  --color-${name}: light-dark(${light}, ${dark});`);
});

const css = `

@theme {
${theme.join('\n')}
}

:root {
${root.join('\n')}
}
`;

writeFileSync(out, css);
console.log(`tokens: wrote ${out.pathname}`);
