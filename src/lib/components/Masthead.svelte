<script lang="ts">
  import type { Weather } from '../data/weather.ts';
  import Clock from './Clock.svelte';
  import TickerLine from './TickerLine.svelte';
  
  interface Props {
    title?: string;
    headline?: string;
    weather?: Weather | null;
  }

  const {
    title = 'Ars Sans Ego',
    headline = 'Jackelyn is a research-driven product professional based in Detroit, MI.',
    weather = null,
  }: Props = $props();
</script>

<section class="@container flex flex-col gap-3 p-5 bg-[#e9e8e5dd] dark:bg-[#3e3a36dd] border-[0.8px] border-[light-dark(#3c352a,#908f8a)]">
  <div class="banner text-center py-2">
    <h1 class="text-4xl font-normal tracking-tighter uppercase  @4xl:col-start-2 text-[#3c352a] dark:text-[#cfcabd] max-[555px]:text-2xl">
      {title}
    </h1>
    <p class="text-[0.9rem] uppercase"><Clock showTime={false} /></p>
  </div>
  {#if weather}

  <p class="italic">
    <strong class="font-semibold  text-[#3c352a] dark:text-[#cfcabd]">Forecast for Detroit, MI.</strong>
    Today, {weather.today.summary}, high {weather.today.high}, low {weather.today.low},
    gusts up to {weather.today.gusts} mph. Tomorrow, {weather.tomorrow.summary},
    high {weather.tomorrow.high}, low {weather.tomorrow.low}.
  </p>
   
  {/if}

  <TickerLine />
    
  <h2 class="text-5xl font-medium italic max-[555px]:text-3xl text-[#3c352a] dark:text-[#cfcabd]">
    {headline}
  </h2>
  <a
    href="/about"
    class="group flex items-center uppercase text-sm leading-1.5 text-[#6A6864] hover:text-[#3c352a] dark:text-[#8C8373] dark:hover:text-[#cfcabd]"
  >
    <span class="group-hover:underline group-hover:italic">Continued on about page</span>
    <span class="material-symbols-outlined" aria-hidden="true">chevron_right</span>
  </a>
</section>