<script lang="ts">
  import { onMount } from 'svelte';
  import heroHome from '#lib/assets/branding/hero-home.png';
  import Masthead from '#lib/components/Masthead.svelte';
  import ProjectCard from '#lib/components/ProjectCard.svelte';
  import { projects } from '#lib/data/projects.ts';
  import PageHeader from '../lib/components/PageHeader.svelte';
 


  const { data } = $props();
  const featured = projects.filter((p) => p.featured);

  let grid: HTMLDivElement;

  onMount(() => {
    let cleanup = () => {};

    (async () => {
      const { gsap } = await import('gsap');
      const { ScrollTrigger } = await import('gsap/ScrollTrigger');
      gsap.registerPlugin(ScrollTrigger);

      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const cards = grid.querySelectorAll('.project-card');

        gsap.set(cards, { opacity: 0, y: 30 });

        ScrollTrigger.batch(cards, {
          start: 'top 90%',
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, {
              opacity: 1,
              y: 0,
              stagger: 0.1,
              duration: 1,
              ease: 'sine.out',
            }),
        });
      });

      cleanup = () => mm.revert();
    })();

    return () => cleanup();
  });
</script>

<svelte:head>
  <title>Home - Jackelyn Toral</title>
  <meta name="description" content="Home page for Jackelyn Toral's portfolio." />
</svelte:head>

<section class="home">
  <div class="sticky top-0 right-0 left-0 z-10 sm:left-[clamp(350px,20vw,375px)]">
    <PageHeader section="Home" />
  </div>
  <enhanced:img
    class="fixed inset-0 -z-10 h-dvh w-full object-cover"
    src={heroHome}
    alt=""
  />
  <div class="p-5">
    <div class="h-[25dvh]"></div>
    <div class="pb-5">
      <Masthead weather={data.weather} />
    </div>


    <div class="px-5 pt-5 pb-5 bg-[#e9e8e5dd] dark:bg-[#3e3a36dd] border-[0.8px] border-[light-dark(#3c352a,#908f8a)]">
      <p class="font-medium text-2xl text-[#3c352a] dark:text-[#cfcabd]">Featured Projects</p>
      <div bind:this={grid} class="grid grid-cols-1 gap-5 pt-2 min-[444px]:grid-cols-2">
        {#each featured as project (project.slug)}
          <ProjectCard {project} />
        {/each}
      </div>
    </div>
  </div>
</section>

