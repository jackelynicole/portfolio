<script lang="ts">
	import portfolioLux from '#lib/assets/branding/portfolio-lux.webp';
  	import portfolioNox from '#lib/assets/branding/portfolio-nox.webp';
	import PageHeader from '#lib/components/PageHeader.svelte';
    import MoreProjects from '#lib/components/MoreProjects.svelte'
	import tokens from '#lib/tokens/tokens.json';

	type Token = { $type?: string; $value: unknown; $description?: string; $extensions?: { alpha?: number } };
	type Group = Record<string, unknown>;

	const isToken = (n: unknown): n is Token => !!n && typeof n === 'object' && '$value' in n;

	function lookup(path: string): Token {
		const node = path.split('.').reduce<unknown>((n, k) => (n as Group)?.[k], tokens);
		if (!isToken(node)) throw new Error(`Unknown token {${path}}`);
		return node;
	}

	function resolve(node: Token): { hex: string; alpha: number | null } {
		const ref = typeof node.$value === 'string' && node.$value.match(/^\{(.+)\}$/);
		const hex = ref ? resolve(lookup(ref[1])).hex : String(node.$value);
		return { hex, alpha: node.$extensions?.alpha ?? null };
	}

	const primitives = Object.entries(tokens.primitive)
		.map(([family, steps]) => ({
			family,
			steps: Object.entries(steps as Group)
				.filter(([step, node]) => !step.startsWith('$') && (node as Token).$type === 'color')
				.map(([step, node]) => ({ step, hex: resolve(node as Token).hex }))
		}))
		.filter((f) => f.steps.length > 0);


	const tokenEntries = (group: unknown) =>
		Object.entries(group as Group).filter(([k]) => !k.startsWith('$')) as [string, Token][];
	const fontFamilies = tokenEntries(tokens.primitive.family).map(([name, t]) => {
		const list = t.$value as string[];
		return { name, face: list[0], stack: list.map((f) => (/\s/.test(f) ? `"${f}"` : f)).join(', ') };
	});
	const fontWeights = tokenEntries(tokens.primitive.weight).map(([name, t]) => ({ name, value: Number(t.$value) }));
	const fontSizes = tokenEntries(tokens.primitive.size).map(([name, t]) => ({
		name,
		size: String(t.$value),
		leading: String((tokens.primitive.leading as Group)[name] ? ((tokens.primitive.leading as Group)[name] as Token).$value : '')
	}));

	type Usage = { group?: string; use: string; avoid: string };
	const pairs = Object.entries(tokens.pair)
		.filter(([k]) => !k.startsWith('$'))
		.map(([name, node]) => {
			const t = node as { $value: { light: string; dark: string }; $extensions: { usage: Usage } };
			const lightPath = t.$value.light.slice(1, -1);
			const darkPath = t.$value.dark.slice(1, -1);
			return {
				name,
				...t.$extensions.usage,
				light: { path: lightPath, ...resolve(lookup(lightPath)) },
				dark: { path: darkPath, ...resolve(lookup(darkPath)) }
			};
		});


	const colorGroups = [
		{ name: 'Surface', intro: 'Either routes or components, this is what content is overlayed on.' },
		{ name: 'Text', intro: 'Three levels of emphasis: read it, read it first, or glance at it.' },
		{ name: 'Line', intro: 'One hairline for every border and rule.' },
		{ name: 'Interaction', intro: 'Colors that only appear under the pointer.' },
		{ name: 'Accent', intro: 'One accent, kept for links.' }
	].map((g) => ({ ...g, tokens: pairs.filter((p) => p.group === g.name) }));

	type TypeUsage = Usage & { family: string; weight: string; style: string; tracking: string };
	const typeSamples: Record<string, string> = {
		titulus: 'Page Title',
		citatio: '“Citation”',
		caput: 'Heading',
		subcaput: 'Subheading',
		textus: 'Body Text',
		nota: 'Captions',
		minor: 'Footnote',
		signum: 'Label · Tags'
	};
	const typeRoles = Object.entries(tokens.role.typus)
		.filter(([k]) => !k.startsWith('$'))
		.map(([name, node]) => {
			const t = node as { $value: { fontSize: string; lineHeight: string }; $extensions: { usage: TypeUsage } };
			const u = t.$extensions.usage;
			return {
				name,
				...u,
				size: resolve({ $value: t.$value.fontSize }).hex,
				leading: resolve({ $value: t.$value.lineHeight }).hex,
				sample: typeSamples[name] ?? name,
				// For the live specimen: the first weight and style listed are the default.
				sampleWeight: u.weight.match(/\d+/)?.[0] ?? '400',
				sampleItalic: u.style.startsWith('italic'),
				sampleUpper: u.style.includes('uppercase'),
				sampleTracking: u.tracking.match(/\(([^)]+)\)/)?.[1] ?? null
			};
		});
	const remToPx = (v: string) => `${parseFloat(v) * 16}px`;

	const primitiveCount = primitives.reduce((n, f) => n + f.steps.length, 0);
	const count = (g: unknown) => Object.keys(g as Group).filter((k) => !k.startsWith('$')).length;
	const p = tokens.primitive;
	const primitiveTotal = primitiveCount + count(p.size) + count(p.family) + count(p.weight) + count(p.space);
</script>

<svelte:head>
	<title>Design System - Jackelyn Toral</title>
	<meta name="description" content="Case study on the design system behind this portfolio." />
	<meta name="robots" content="noindex" />
</svelte:head>

<section class="design-system">
	<PageHeader section="design system" />
	<div class="p-5 pt-10 text-xl">
		<div class="grid not-last:gap-10 gap-5 px-50 max-[1200px]:px-30 max-[888px]:px-5 max-[555px]:px-0">
			<div class="overview">
				<h1 class="text-5xl font-normal tracking-tight text-opus-illumina">Design System</h1>
				<p class="pt-3 text-2xl italic font-light lining-nums">Rebuilding my portfolio and the design system that stemmed from the choice of transitioning from Webflow.</p>
				<dl class="grid grid-cols-4 gap-4 py-10 text-lg max-[1200px]:grid-cols-2 max-[777px]:grid-cols-1">
					<div>
						<dt class="font-semibold text-opus-illumina">Role</dt>
						<dd>Design Development</dd>
					</div>
					<div>
						<dt class="font-semibold text-opus-illumina">Timeline</dt>
						<dd>October - December 2026</dd>
					</div>
					<div>
						<dt class="font-semibold text-opus-illumina">Tools</dt>
						<dd>Figma, SvelteKit, TypeScript, Tailwind CSS, Storybook</dd>
					</div>
					<div>
						<dt class="font-semibold text-opus-illumina">Scope</dt>
						<dd>{primitiveTotal} primitives, {pairs.length} semantic color pairings, 2 typefaces, 1 portfolio</dd>
					</div>
				</dl>
				<picture>
					<source srcset={portfolioLux} media="(prefers-color-scheme: dark)" />
					<img
						class="block h-auto w-full"
						src={portfolioNox}
						alt=""
					/>
				</picture>
			</div>

			<div class="problem">
				<h2 class="text-3xl font-medium text-opus-illumina">Problem</h2>
				<p class="pb-5">Don't get me wrong, making this portfolio has been a labor of love. Only that as its grown from its predecessor in Webflow, it's become rather easy to miss minor mistakes that would carry over from copying and pasting text from case study to case study. It was inevitable; time to streamline our design system.</p>
				<p class="pb-5">When I was initially working on what would ultimately be the tech stack for this site, I knew that I wanted to use Tailwind CSS because it would evade having to constantly jump between the html and the style.css pages. I chose SvelteKit because it would let me use Storybook, which is a useful tool to build out components before adding them to your routes.</p>
				<p class="pb-5">However, implementing design tokens took it to the next level; it's so much easier to read the code. The refactoring was something I didn't think was needed until I implemented it. Just look at how much easier it is to read the code here now!</p>
				<div class="grid grid-cols-2 gap-5 text-sm max-[777px]:grid-cols-1">
					<div>
						<pre class="p-4 h-25 content-center text-center whitespace-pre-wrap border-[0.8px] border-linea bg-charta"><code>&lt;div class="bg-[#d9d9d9] dark:bg-[#282723] text-[#363537] dark:text-[#aba9a5]"&gt;</code></pre>
						<p class="text-nota">Before</p>
					</div>
					<div>
						<pre class="p-4 h-25 content-center text-center whitespace-pre-wrap border-[0.8px] border-linea bg-charta"><code>&lt;div class="bg-pagina text-opus"&gt;</code></pre>
						<p class="text-nota">After</p>
					</div>
				</div>
			</div>

			<div class="structure">
				<h2 class="text-3xl font-medium text-opus-illumina">Structure</h2>
				<p class="pb-5">While the design tokens follow similar conventions to other design systems, I drew inspiration from the Vitruvian principles to build something that would be easily scalable, has a clear definable function, and brings Venusian themes to well... code.</p>
				<ol class="grid grid-cols-3 gap-5 text-lg max-[777px]:grid-cols-1">
					<li class="p-5 flex flex-col content-between border-[0.8px] border-linea bg-charta">
						<div>
							<p class="font-semibold text-opus-illumina">Primitive</p>
							<p>Raw values, numbered 50 (near white) to 750 (near black) by perceived lightness.</p>
						</div>
						<p class="pt-2 font-jost font-light text-sm uppercase">lux.100 → #d9d9d9</p>
					</li>
					<li class="p-5 flex flex-col content-between border-[0.8px] border-linea bg-charta">
						<div>
							<p class="font-semibold text-opus-illumina">Role</p>
							<p>What a color is for, with a light and a dark version.</p>
						</div>
						<p class="pt-2 font-jost font-light text-sm uppercase content-end">pagina.lux → lux.100</p>
					</li>
					<li class="p-5 border-[0.8px] border-linea bg-charta">
						<p class="font-semibold text-opus-illumina">Pair</p>
						<p>One name that switches with the color scheme. This is what markup uses.</p>
						<p class="pt-2 font-jost font-light text-sm  uppercase">bg-pagina</p>
					</li>
				</ol>
			</div>

			<div class="primitive">
				<h2 class="text-3xl font-medium text-opus-illumina">Primitive</h2>
				<div class="grid gap-5 pt-2">
					{#each primitives as { family, steps } (family)}
						<div>
							<p class="pb-2 font-jost text-sm uppercase">{family}</p>
							<div class="flex flex-wrap gap-4">
								{#each steps as { step, hex } (step)}
									<div class="w-28 text-base">
										<div class="h-16 border-[0.8px] border-linea" style:background-color={hex}></div>
										<p class="pt-1 font-semibold lining-nums">{step}</p>
										<p class="font-jost font-light text-sm uppercase">{hex}</p>
									</div>
								{/each}
							</div>
						</div>
					{/each}
					<div>
						<p class="pb-2 font-jost text-sm uppercase">Typefaces</p>
						<div class="grid grid-cols-2 gap-4">
							{#each fontFamilies as f (f.name)}
								<div class="w-full p-4 text-base border-[0.8px] border-linea bg-charta">
									<p class="text-5xl text-opus-illumina" style:font-family={f.stack}>Aa</p>
									<p class="pt-2 font-semibold">{f.name}</p>
									<p class="font-jost font-light text-sm uppercase">{f.stack}</p>
								</div>
							{/each}
						</div>
					</div>
					<div>
						<p class="pb-2 font-jost text-sm uppercase">font weight</p>
						<div class="grid grid-cols-5 p-4 gap-4 bg-charta border-[0.8px] border-linea">
							{#each fontWeights as w (w.name)}
								<div class="w-28 text-base">
									<p class="text-4xl text-opus-illumina" style:font-weight={w.value}>Aa</p>
									<p class="pt-1 font-semibold">{w.name}</p>
									<p class="font-jost font-light text-sm uppercase lining-nums">{w.value}</p>
								</div>
							{/each}
						</div>
					</div>
					<div>
						<p class="pb-2 font-jost text-sm uppercase">size / leading</p>
						<div class="grid p-4 gap-3 bg-charta border-[0.8px] border-linea content-end">
							{#each fontSizes as s (s.name)}
								<div class="grid grid-cols-[7rem_1fr] content-end gap-4 not-last:border-b-[0.8px] border-linea not-last:pb-2">
									<div class="text-base content-end">
										<p class="font-semibold">{s.name}</p>
										<p class="font-jost font-light text-sm uppercase lining-nums">{remToPx(s.size)} / {s.leading}</p>
									</div>
									<p class="text-opus-illumina truncate content-end" style:font-size={s.size} style:line-height={s.leading}>The quick brown fox</p>
								</div>
							{/each}
						</div>
					</div>
				</div>
			</div>

			<div class="semantics">
				<h2 class="text-3xl font-medium text-opus-illumina">Semantics</h2>
				<p class="pb-5">These go beyond the primitive values and give them context to work with.</p>
				{#each colorGroups as g (g.name)}
					<div class="pb-0 not-last:pb-5">
						<h3 class="pb-2 font-jost text-sm uppercase">{g.name}</h3>		
						<div class="grid grid-cols-3 gap-5 max-[777px]:grid-cols-1">
							{#each g.tokens as p (p.name)}
								<div class="grid grid-cols-1 grid-rows-[auto_auto_1fr] gap-4 p-4 text-base border-[0.8px] border-linea bg-charta">
									<p class="text-lg font-semibold text-opus-illumina border-b-[0.8px] border-linea">{p.name}</p>
									<div class="grid grid-cols-2 gap-4">
										<div class="justify-left">
											<div class="w-full h-16 border-[0.8px] border-linea" style:background-color={p.light.hex} style:opacity={p.light.alpha}></div>
											<p class="py-2 font-jost font-light text-sm uppercase">{p.light.hex}</p>
										</div>
										<div class="justify-left">
											<div class="w-full h-16 border-[0.8px] border-linea" style:background-color={p.dark.hex} style:opacity={p.dark.alpha}></div>
											<p class="py-2 font-jost font-light text-sm uppercase">{p.dark.hex}</p>
										</div>
									</div>
									<dl class="flex flex-col gap-4">
										<div>
											<dt class="font-jost font-normal text-sm text-opus-illumina uppercase">Use for</dt>
											<dd>{p.use}</dd>
										</div>
										<div>
											<dt class="font-jost font-normal text-sm text-opus-illumina uppercase">Don't use for</dt>
											<dd>{p.avoid}</dd>
										</div>
									</dl>
								</div>
							{/each}
						</div>
					</div>
				{/each}
				<p class="pb-2 font-jost text-sm uppercase">type</p>
				<div class="grid grid-cols-1 gap-5 pb-0 not-last:pb-5">
					{#each typeRoles as t (t.name)}
						<div class="grid grid-cols-2 gap-4 p-5 text-base font-normal border-[0.8px] border-linea bg-charta">
							<p
								class="text-opus-illumina"
								class:uppercase={t.sampleUpper}
								class:italic={t.sampleItalic}
								class:font-jost={t.family === 'Jost'}
								style:font-size={t.size}
								style:font-weight={t.sampleWeight}
							>
								{t.sample}
							</p>
							<div class="grid gap-5 max-[777px]:grid-cols-1">
								<dl class="grid grid-rows-[auto_1fr] gap-x-3 content-start lining-nums">
									<dt class="text-lg font-semibold text-opus-illumina border-b-[0.8px] border-linea">text-{t.name}</dt>
									<dt class="text-base text-opus-illumina font-semibold uppercase">Family: <span class="font-normal text-opus">{t.family}</span></dt>
									<dt class="text-base text-opus-illumina font-semibold uppercase">Size: <span class="font-normal text-opus">{remToPx(t.size)}</span></dt>
									<dt class="text-base text-opus-illumina font-semibold uppercase">Weight: <span class="font-normal text-opus">{t.weight}</span></dt>
									<dt class="text-base text-opus-illumina font-semibold uppercase">Style: <span class="font-normal text-opus">{t.style}</span></dt>
								</dl>
								<dl class="grid gap-2 content-start">
									<div>
										<dt class="font-jost font-normal text-sm text-opus-illumina uppercase">Use for</dt>
										<dd>{t.use}</dd>
									</div>
									<div>
										<dt class="font-jost font-normal text-sm text-opus-illumina uppercase">Don't use for</dt>
										<dd>{t.avoid}</dd>
									</div>
								</dl>
							</div>
						</div>
					{/each}
				</div>
			</div>

			<MoreProjects />
		</div>
	</div>
</section>
