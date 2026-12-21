<script lang="ts">
  import type { Weather } from '../data/weather.ts';
  import Clock from './Clock.svelte';
  import TickerLine, { type Quote } from './TickerLine.svelte';
  
  interface Props {
    title?: string;
    headline?: string;
    weather?: Weather | null;
    quotes?: Promise<Quote[]> | Quote[];
  }

  const {
    title = 'Ars Sans Ego',
    headline = 'Jackelyn is a research-driven product designer based in Detroit, MI.',
    weather = null,
    quotes = [],
  }: Props = $props();
</script>

<section class="@container flex flex-col gap-3 p-5 bg-tela border-[0.8px] border-linea">
  <div class="banner text-center py-2">
    <h1 class="text-4xl font-normal tracking-tighter uppercase @4xl:col-start-2 text-opus-illumina max-[555px]:text-2xl">
      {title}
    </h1>
    <p class="text-[0.9rem] uppercase"><Clock showTime={false} /></p>
  </div>
  {#if weather}
    <p class="italic">
      <strong class="font-semibold text-opus-illumina">Forecast for Detroit, MI.</strong>
      {weather.sentences.join(' ')}
    </p>
  {/if}

  {#await quotes}
    <TickerLine pending />
  {:then q}
    <TickerLine quotes={q} />
  {/await}
    
  <h2 class="text-5xl font-medium italic max-[555px]:text-3xl text-opus-illumina">
    {headline}
  </h2>
  <a
    href="/about"
    class="group flex items-center uppercase text-sm leading-1.5 text-umbra hover:text-opus-illumina"
  >
    <span class="group-hover:underline group-hover:italic">Continued on about page</span>
    <span class="material-symbols-outlined" aria-hidden="true">chevron_right</span>
  </a>
</section>