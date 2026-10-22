<script lang="ts">
  import type { Weather } from '../data/weather.ts';
  import Clock from './Clock.svelte';

  interface Props {
    title?: string;
    headline?: string;
    body?: string[];
    weather?: Weather | null;
  }

  const {
    title = 'Ars Sans Ego',
    headline = 'Jackelyn is a research-driven product professional based in Detroit, MI.',
    body = [
      'Lorem ipsum dolor sit amet consectetur adipiscing elit. Est dignissimos pariatur expedita temporibus adipiscing corrupti mollit. Dolor harum cupiditate tempor cupiditate sit est et cum rerum mollitia in quod. Distinctio in ex vel animi nobis mollitia proident qui et sint. Sint velit odio nulla harum qui. Possimus et incididunt et consectetur occaecat odio. Eiusmod placeat officia eum eligendi eu lorem minus accusamus ut ex reprehenderit similique.', 
      'Sunt nam distinctio maxime culpa quos optio illum. Officia non assumenda quo fugiat vel in et quis nisi assumenda. Id fugiat nam sunt possimus aliqua provident laboris qui distinctio. Veniam vero occaecat et vero id quas qui. Officia non assumenda quo fugiat vel in et quis nisi assumenda. Id fugiat nam sunt possimus aliqua provident laboris qui distinctio. Et magna tempore quo accusamus.',
    ],
    weather = null,
  }: Props = $props();
</script>

<section class="@container flex flex-col gap-3 p-5 pb-10 bg-[#e9e8e5dd] dark:bg-[#3e3a36dd] border-[0.8px] border-[light-dark(#3c352a,#908f8a)]">
  <div class="banner text-center ">
    <h1 class="text-4xl font-normal tracking-tighter uppercase  @4xl:col-start-2 text-[#3c352a] dark:text-[#cfcabd]">
      {title}
    </h1>
    <p class="text-[0.9rem] uppercase"><Clock showTime={false} /></p>
  </div>
  {#if weather}

  <p class="italic">
    <strong class="font-medium  text-[#3c352a] dark:text-[#cfcabd]">Forecast for Detroit, MI.</strong>
    Today, {weather.today.summary}, high {weather.today.high}, low {weather.today.low},
    gusts up to {weather.today.gusts} mph. Tomorrow, {weather.tomorrow.summary},
    high {weather.tomorrow.high}, low {weather.tomorrow.low}.
  </p>
   
  {/if}
    
  <hr class="border-t text-[#3c352a] dark:text-[#cfcabd]" />
    <h2 class="text-4xl font-medium italic  text-[#3c352a] dark:text-[#cfcabd]">
        {headline}
    </h2>
    <div lang="en" class="columns-1 gap-5 sm:columns-2 lg:columns-4">
        {#each body as paragraph}
            <p class="indent-8 text-justify hyphens-auto">{paragraph}</p>
        {/each}
    </div>
</section>