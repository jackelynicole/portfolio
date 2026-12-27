---
name: portfolio-ui
description: Builds, refines and reviews Jackelyn's portfolio site (SvelteKit, Tailwind v4, design tokens, GSAP). Use for any change to src/routes, src/lib/components, the token file, the oracle, or motion on this site.
---

# Portfolio UI

Before you edit, say which page and which element you're changing, and what the visitor should notice first. If the change doesn't serve that, stop and ask.

## Make the change in the right place

1. **Tokens first.** Colours, type sizes, weights, spacing and families live in `src/lib/tokens/tokens.json`. Edit there, then run `node scripts/tokens.js`. Never hand-edit `tokens.css`.
2. **Use pair names as classes.** `text-apex-sanguis-ink`, `bg-apex-sanguis-surface`. Role-level keys also generate classes, so don't use them in markup.
3. **No raw hex in components.** If a colour is needed twice, make it a token. The exceptions are the dialog background and backdrop in the oracle, which are noted as unfinished.
4. **Leave other elements alone.** When adding a spread, panel or button, don't restyle its neighbours. Check the diff touches only what was asked.

## Show code before changing it

- Any code change or suggestion is first shown in chat as a code snippet, with the file path and the lines it replaces. Wait for a yes before editing.
- If a token looks mislabelled (a name that doesn't match its job, a value that doesn't match its name, or a pair whose light and dark values are swapped), show the token entry as a snippet and say what looks wrong. Don't edit it.
- Only edit after the user agrees to the snippet.

## Code style

- Write no comments in code. Do not leave notes for other agents, and do not explain shortcuts in comments. If code needs a comment to make sense, optimise it instead by renaming, extracting or simplifying until it reads clearly.
- When something fails, find the root cause before changing anything. Do not patch the symptom, add a comment to cover it, or add a workaround around it. If the root cause can't be fixed right now, say so in chat, describe the cause, and ask before doing anything else.
- Quick fixes and patchwork slow the site and confuse the next agent. Every change should leave the code simpler than it was found.

## Know the gotchas

- Thanatos weights come from `font-weight` classes. `font-variation-settings` must not set `wght`. The default weight is set in `@layer base`.
- GSAP owns the inline `transform` on any element it animates. Don't add Tailwind `rotate-*` or `translate-*` to that element. Set rotation through GSAP.
- Don't pad an SVG that should fill its container.
- A `div`, `picture` or `button` with pointer handlers needs `role="presentation"`, or svelte-check warns.

## Motion

- Every animation checks `prefers-reduced-motion` and falls back to a static state.
- Pointer effects check `pointerType === 'mouse'`. Touch gets the resting state.
- Decorative CSS animation uses `motion-safe:`.
- Keep effects small. A spin, a turn or a short nudge is enough. Don't add an animation library for one effect.

## Async and state

- Any flow that awaits (the oracle draw, the shuffle, the deck fetch) takes a run number. Closing the overlay calls `resetOverlay`, which increments the number, so a late request can't change the screen.
- New overlay state must be reset in `resetOverlay`.
- Stacks and flips in the yes/no spread flip only the first unfinished stack. Keep that rule.

## Oracle data

- The deck comes from `/api/tarot`, which caches the 78 cards. Fields: `name`, `type`, `value`, `meaning_up`, `meaning_rev`.
- Aces are `type === 'minor' && value === 'ace'`. The Magician also has value `1`, so never match on value alone.
- Yes/no rules live in `src/lib/data/yesno.ts`. If the rules change, change the reading guide text on the reveal screen to match.

## Accessibility and checks

- Run `npx svelte-check --tsconfig ./tsconfig.json --output machine` after every change. It must report 0 errors.
- Check text/background pairs against WCAG AA: 4.5:1 for text, 3:1 for large text.
- Check the change at phone and desktop widths in the browser pane at `localhost:5173`. Say which widths and states you didn't check.
- The user runs the dev server. Don't start another one.

## Copy and git

- Don't rewrite the user's copy. Suggest edits and wait for approval.
- Don't commit, push or open a PR unless asked. Check the current branch before editing.
- Don't delete files without asking.
