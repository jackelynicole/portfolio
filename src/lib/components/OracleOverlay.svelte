<script lang="ts">
  import { tick, untrack } from 'svelte';
  import { prefersReducedMotion } from 'svelte/motion';
  import { gsap } from 'gsap';
  import { drawLabelled, drawSpread, meaningOf, type Card, type Reading } from '../data/tarot';
  import { dealStacks, interpret, isAce, stackState, STACK_SIZE, type Dealt, type YesNoResult } from '../data/yesno';
  import spiralDark from '../assets/oracles/spiral-dark.svg';
  import spiralLight from '../assets/oracles/spiral-light.svg';

  interface Props {
    open?: boolean;
  }
  let { open = $bindable(false) }: Props = $props();

  let dialog = $state<HTMLDialogElement>();
  let shuffleEl = $state<HTMLElement>();
  let pressedBackdrop = false;

  type Kind = 'three' | 'yesno' | 'swot';

  const SWOT_LABELS = ['Strengths', 'Weaknesses', 'Opportunities', 'Threats', 'Central theme'];
  const SWOT_PLACE: Record<string, string> = {
    Strengths: 'col-start-2 row-start-1 max-[777px]:col-auto max-[777px]:row-auto',
    Weaknesses: 'col-start-1 row-start-2 max-[777px]:col-auto max-[777px]:row-auto',
    'Central theme': 'col-start-2 row-start-2 max-[777px]:col-auto max-[777px]:row-auto',
    Opportunities: 'col-start-3 row-start-2 max-[777px]:col-auto max-[777px]:row-auto',
    Threats: 'col-start-2 row-start-3 max-[777px]:col-auto max-[777px]:row-auto',
  };
  type Phase = 'spread' | 'question' | 'shuffling' | 'reveal';
  type Column = { label: string; card: Card; reversed: boolean; info: string[] };

  let phase = $state<Phase>('spread');
  let kind = $state<Kind>('three');
  let question = $state('');
  let deck = $state<Card[] | null>(null);
  let columns = $state<Column[]>([]);
  let revealed = $state<boolean[]>([]);
  let error = $state('');

  let stacks = $state<Dealt[][]>([]);
  let flipped = $state<number[]>([0, 0, 0]);
  let stackEls = $state<(HTMLElement | undefined)[]>([]);
  let flipping = $state(false);

  let run = 0;
  const states = $derived([0, 1, 2].map((i) => stackState(stacks[i] ?? [], flipped[i] ?? 0)));
  const activeIndex = $derived(states.findIndex((st) => !st.done));
  const yesNoDone = $derived(stacks.length === 3 && states.every((st) => st.done));
  const yesNoResult = $derived.by<YesNoResult | null>(() =>
    yesNoDone
      ? interpret(
          stacks.map((st, i) => ({
            index: (i + 1) as 1 | 2 | 3,
            cards: st.slice(0, flipped[i]),
            endedBy: states[i].endedBy ?? 'thirteen',
          })),
        )
      : null,
  );

  const canContinue = $derived(question.trim().length > 0);

  $effect(() => {
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  });

  async function loadDeck(): Promise<Card[]> {
    const r = await fetch('/api/tarot');
    if (!r.ok) throw new Error(`tarot ${r.status}`);
    return r.json();
  }

  function pileLines(i: number): string[] {
    const ender: Dealt = stacks[i][flipped[i] - 1];
    const nameLine = `${ender.card.name}${ender.reversed ? ' (reversed)' : ''}`;
    const orientation = ender.reversed ? 'Reversed' : 'Upright';
    if (!isAce(ender.card)) {
      return [nameLine, orientation, ender.reversed ? ender.card.meaning_rev : ender.card.meaning_up];
    }
    const answer = ender.reversed ? 'no' : 'yes';
    let prefix = '';
    if (yesNoResult && yesNoResult.aces.length === 2) {
      const hit = yesNoResult.aces.find((a) => a.dealt === ender || a.dealt.card === ender.card);
      if (hit) prefix = hit.pile === yesNoResult.aces[0].pile ? 'Immediate outcome: ' : 'Final outcome: ';
    }
    return [nameLine, `${prefix}${orientation} ace, so ${answer}.`];
  }

  function flipNext(i: number) {
    if (i !== activeIndex || flipping) return;
    const el = stackEls[i];
    const nextCard = stacks[i][flipped[i]];
    const target = nextCard.reversed ? 180 : 0;

    if (prefersReducedMotion.current || !el) {
      flipped[i] += 1;
      if (el) gsap.set(el, { rotateZ: target });
      return;
    }

    flipping = true;
    const tilt = gsap.utils.random(-8, 8);
    const lift = gsap.utils.random(-14, -4);
    gsap
      .timeline({
        onComplete: () => {
          flipping = false;
        },
      })
      .to(el, {
        rotateY: 90,
        rotateZ: tilt,
        y: lift,
        duration: gsap.utils.random(0.18, 0.34),
        ease: 'power2.in',
        transformPerspective: 900,
      })
      .add(() => {
        flipped[i] += 1;
      })
      .to(el, {
        rotateY: 0,
        rotateZ: target,
        y: 0,
        duration: gsap.utils.random(0.25, 0.45),
        ease: 'power2.out',
      });
  }

  function draw(d: Card[]) {
    if (kind === 'yesno') {
      stacks = dealStacks(d);
      flipped = [0, 0, 0];
      columns = [];
    } else if (kind === 'swot') {
      stacks = [];
      columns = drawLabelled(d, SWOT_LABELS).map((p) => ({
        label: p.label,
        card: p.card,
        reversed: p.reversed,
        info: [
          `${p.card.name}${p.reversed ? ' (reversed)' : ''}`,
          p.reversed ? 'Reversed' : 'Upright',
          p.reversed ? p.card.meaning_rev : p.card.meaning_up,
        ],
      }));
    } else {
      const spread: Reading[] = drawSpread(d);
      stacks = [];
      columns = spread.map((r) => ({
        label: r.position,
        card: r.card,
        reversed: r.reversed,
        info: [
          `${r.card.name}${r.reversed ? ' (reversed)' : ''}`,
          r.reversed ? 'Reversed' : 'Upright',
          meaningOf(r),
        ],
      }));
    }
    revealed = columns.map(() => false);
  }

  function choose(k: Kind) {
    kind = k;
    phase = 'question';
  }

  async function next(e: SubmitEvent) {
    e.preventDefault();
    if (!canContinue) return;
    error = '';
    phase = 'shuffling';
    const current = ++run;

    try {
      deck ??= await loadDeck();
      if (current !== run) return;
      draw(deck);
    } catch {
      if (current !== run) return;
      error = 'The oracles are unavailable right now. Try again in a moment.';
      phase = 'question';
      return;
    }

    await tick();
    if (current !== run) return;
    await shuffleAndCut();
    if (current !== run) return;
    phase = 'reveal';
  }

  async function shuffleAndCut() {
    if (prefersReducedMotion.current || !shuffleEl) return;
    const piles = shuffleEl.querySelectorAll('.pile');
    await gsap.to(piles, {
      x: () => gsap.utils.random(-24, 24),
      rotation: () => gsap.utils.random(-6, 6),
      duration: 0.12,
      stagger: { each: 0.05, from: 'random' },
      repeat: 5,
      yoyo: true,
      ease: 'sine.inOut',
    });
    gsap.set(piles, { x: 0, rotation: 0 });
    await gsap.to(piles, { x: (i: number) => [-150, 0, 150][i], duration: 0.8, ease: 'power2.inOut' });
  }

  function reveal(i: number) {
    revealed[i] = true;
  }

  function resetOverlay() {
    run++;
    if (shuffleEl) gsap.killTweensOf(shuffleEl.querySelectorAll('.pile'));
    phase = 'spread';
    kind = 'three';
    question = '';
    columns = [];
    revealed = [];
    stacks = [];
    flipped = [0, 0, 0];
    flipping = false;
    error = '';
    gsap.killTweensOf(stackEls.filter(Boolean));
    stackEls.forEach((el) => el && gsap.set(el, { clearProps: 'transform' }));
  }

  function backToStart() {
    resetOverlay();
  }

  $effect(() => {
    if (open) return;
    untrack(() => resetOverlay());
  });
</script>

<dialog
  bind:this={dialog}
  aria-label="Oracle game"
  onclose={() => (open = false)}
  onpointerdown={(e) => (pressedBackdrop = e.target === dialog)}
  onclick={(e) => {
    if (pressedBackdrop && e.target === dialog) open = false;
  }}
  class="font-thanatos m-auto h-[80dvh] w-[80dvw] overflow-y-auto border-[0.8px] bg-apex-sanguis-surface text-apex-sanguis backdrop:bg-[#4d0b2b84] "
>
  <div class="relative min-h-full w-full p-10">
    <button type="button" class="group absolute top-5 right-5 z-10" aria-label="Close" onclick={() => (open = false)}>
      <span class="material-symbols-outlined opacity-80 hover:opacity-100 inline-block motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:rotate-90" aria-hidden="true">close</span>
    </button>

    <h2 class="pr-10 text-titulus italic font-bold text-apex-sanguis-illumina">Ask the oracles</h2>

    {#if phase === 'spread'}
      <section class="flex flex-col items-start gap-5">
        <p class="text-2xl italic">Choose a spread.</p>
        <div class="grid grid-cols-3 gap-4 max-[777px]:grid-cols-1">
          <div class="flex flex-col gap-2">
            <button
              type="button"
              onclick={() => choose('three')}
              class="bg-apex-sanguis px-5 h-72 w-56 text-apex-sanguis-mutare text-4xl font-semibold"
            >
              Past, Present, Future
            </button>
            <p class="text-base">3 card spread</p>
          </div>
          <div class="flex flex-col gap-2">
            <button
            type="button"
            onclick={() => choose('yesno')}
            class="bg-apex-sanguis px-5 h-72 w-56 text-apex-sanguis-mutare  text-4xl font-semibold"
          >
            Yes or No
          </button>
            <p class="text-base">3 card spread</p>
          </div>
          <div class="flex flex-col gap-2">
            <button
              type="button"
              onclick={() => choose('swot')}
              class="bg-apex-sanguis px-5 h-72 w-56 text-apex-sanguis-mutare text-4xl font-semibold"
            >
              SWOT
            </button>
            <p class="text-base">5 card spread</p>
          </div>
        </div>
      </section>
    {:else if phase === 'question'}
      <form class="flex flex-col items-start gap-5 max-w-2xl" onsubmit={next}>
        <label for="oracle-question" class="text-2xl italic">What must you probe the oracles about?</label>
        <textarea
          id="oracle-question"
          bind:value={question}
          rows="3"
          maxlength="280"
          placeholder="Type your question, then press Next."
          class="w-full p-4 text-xl text-apex-sanguis-nox placeholder:text-opacity-80 bg-lux-50 border-[0.8px] border-apex-sanguis placeholder:italic"
        ></textarea>
        <div class="flex flex-wrap gap-3">
          <button
            type="button"
            onclick={() => (phase = 'spread')}
            class="bg-apex-sanguis px-5 py-3 text-apex-sanguis-mutare  uppercase text-base"
          >
            Back
          </button>
          <button
            type="submit"
            disabled={!canContinue}
            class="bg-apex-sanguis px-5 py-3 text-apex-sanguis-mutare  uppercase text-base disabled:opacity-60"
          >
            Next
          </button>
        </div>
        {#if error}
          <p class="text-base italic" role="alert">{error}</p>
        {/if}
      </form>
    {:else if phase === 'shuffling'}
      <div class="pt-10 flex flex-col items-center gap-6">
        <p class="text-xl italic">Shuffling and cutting the deck…</p>
        <div bind:this={shuffleEl} class="flex justify-center gap-6" aria-hidden="true">
          {#each [0, 1, 2] as p (p)}
            <div class="pile relative h-72 w-56">
              {#each [0] as i (i)}
                <div
                  class="absolute inset-0 flex items-center justify-center border-[0.8px] border-linea bg-apex-sanguis"
                  style:transform={`translate(${i * 2}px, ${-i * 2}px)`}
                >
                  <picture>
                    <source srcset={spiralLight} media="(prefers-color-scheme: light)" />
                    <img class="h-16 w-auto" src={spiralDark} alt="" />
                  </picture>
                </div>
              {/each}
            </div>
          {/each}
        </div>
      </div>
    {:else}
      <section class="pt-5 flex flex-col gap-6">
        <p class="text-xl italic">“{question}”</p>

{#if kind === 'yesno'}
          <p class="text-lg">Three stacks are flipped left to right, and each ends on an ace or after thirteen cards. One ace: upright means yes, reversed means no. Two aces: the left one is the immediate outcome and the right one is the final outcome. Three aces mean yes. No aces means question cannot be answered at this time.</p>
          <div class="grid grid-cols-3 gap-5 max-[777px]:grid-cols-1">
            {#each stacks as st, i (i)}
              {@const n = flipped[i]}
              {@const enabled = i === activeIndex}
              {@const shown = n > 0 ? st[n - 1] : null}
              <div class="flex flex-col">
                <p class="font-medium text-base uppercase">{['Left stack', 'Middle stack', 'Right stack'][i]}</p>
                <p class="text-base uppercase pb-4">{STACK_SIZE - n} left</p>
                <button
                  type="button"
                  class="h-72 w-56 flex items-center justify-center p-5 border-[0.8px] border-linea bg-apex-sanguis"
                  class:opacity-50={!enabled && !states[i].done}
                  disabled={!enabled}
                  bind:this={stackEls[i]}
                  onclick={() => flipNext(i)}
                  aria-label={enabled ? `Flip the ${['left', 'middle', 'right'][i]} stack` : `${['Left', 'Middle', 'Right'][i]} stack`}
                >
                  {#if shown}
                    <span class="text-3xl text-center font-semibold text-apex-sanguis-mutare">{shown.card.name}</span>
                  {:else}
                    <picture>
                      <source srcset={spiralLight} media="(prefers-color-scheme: light)" />
                      <img class="h-24 w-auto" src={spiralDark} alt="" />
                    </picture>
                  {/if}
                </button>
                {#if states[i].done}
                  <div class="flex flex-col gap-2">
                    {#each pileLines(i) as line, k (k)}
                      <p class="text-lg">{line}</p>
                    {/each}
                  </div>
                {/if}
              </div>
            {/each}
          </div>
        {:else}
        <div class="grid grid-cols-3 gap-5 max-[777px]:grid-cols-1">
          {#each columns as c, i (c.label)}
            <div class="flex flex-col gap-4 {kind === 'swot' ? SWOT_PLACE[c.label] : ''}">
              <p class="font-medium text-base uppercase">{c.label}</p>
              <button
                type="button"
                class="flip h-72 w-56 text-left"
                onclick={() => reveal(i)}
                disabled={revealed[i]}
                aria-label={revealed[i] ? c.card.name : `Reveal the ${c.label.toLowerCase()}`}
              >
                <div class="flip-inner relative h-full w-full" class:is-up={revealed[i]}>
                  <div class="face back absolute inset-0 flex items-center justify-center border-[0.8px] border-linea bg-apex-sanguis">
                    <picture>
                      <source srcset={spiralLight} media="(prefers-color-scheme: light)" />
                      <img class="h-24 w-auto" src={spiralDark} alt="" />
                    </picture>
                  </div>
                  <div class="face front absolute inset-0 flex items-center p-5 border-[0.8px] border-linea bg-apex-sanguis" class:rotate-180={c.reversed}>
                    <span class="text-3xl text-center font-semibold text-apex-sanguis-mutare">{c.card.name}</span>
                  </div>
                </div>
              </button>
              {#if revealed[i]}
                <div class="flex flex-col gap-2">
                  {#each c.info as line, n (n)}
                    <p class="text-lg">{line}</p>
                  {/each}
                </div>
              {/if}
            </div>
          {/each}
        </div>

        {/if}

        {#if yesNoResult}
          <p class="text-3xl font-medium italic text-apex-sanguis">Answer: {yesNoResult.summary}</p>
        {/if}

        <div>
          <button
            type="button"
            onclick={backToStart}
            class="bg-apex-sanguis px-5 py-3 text-apex-sanguis-mutare uppercase text-base"
          >
            Back to the oracles
          </button>
        </div>
      </section>
    {/if}
  </div>
</dialog>

<style>
  .flip {
    perspective: 900px;
  }
  .flip-inner {
    transform-style: preserve-3d;
    transition: transform 0.7s ease;
  }
  .flip-inner.is-up {
    transform: rotateY(180deg);
  }
  .face {
    backface-visibility: hidden;
    -webkit-backface-visibility: hidden;
  }
  .front {
    transform: rotateY(180deg);
  }
  @media (prefers-reduced-motion: reduce) {
    .flip-inner {
      transition: none;
    }
  }
</style>