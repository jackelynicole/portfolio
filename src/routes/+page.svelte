<script lang="ts">
  import heroHome from '#lib/assets/branding/hero-home.webp';
  import Masthead from '#lib/components/Masthead.svelte';
  import ProjectCard from '#lib/components/ProjectCard.svelte';
  import { projects } from '#lib/data/projects.ts';
  import PageHeader from '../lib/components/PageHeader.svelte';
  import { revealOnScroll } from '../lib/actions/revealOnScroll';

  const { data } = $props();
  const featured = projects.filter((p) => p.featured);
</script>

<svelte:head>
  <title>Home - Jackelyn Toral</title>
  <meta name="description" content="Home page for Jackelyn Toral's portfolio." />
</svelte:head>

<section class="home">
  <div class="sticky top-0 right-0 left-0 z-10 sm:left-[clamp(350px,20vw,375px)]">
    <PageHeader section="Home" showBack={false} />
  </div>
  <enhanced:img
    class="fixed inset-0 -z-10 h-dvh w-full object-cover"
    src={heroHome}
    alt=""
  />
  <div class="grid gap-5 p-5">
    <div class="h-[25dvh]"></div>
    <div>
      <Masthead weather={data.weather} quotes={data.quotes} />
    </div>
    <div class="p-5 bg-tela border-[0.8px] border-linea">
      <div class="flex items-end justify-between">
        <p class="text-2xl font-medium text-opus-illumina">Featured Projects</p>
        <a
          href="/work"
          class="group flex items-center uppercase text-sm text-umbra hover:text-opus-illumina"
        >
          <span class="group-hover:underline group-hover:italic">See all work</span>
          <span class="material-symbols-outlined" aria-hidden="true">chevron_right</span>
        </a>
      </div>
      <div use:revealOnScroll class="grid grid-cols-2 gap-5 pt-2 max-[777px]:grid-cols-1">
        {#each featured as project (project.slug)}
          <ProjectCard {project} />
        {/each}
      </div>
    </div>
    <div class="p-5 bg-tela border-[0.8px] border-linea">
      <p class="text-subcaput text-opus-illumina font-normal italic">Learn more about the design system behind this site</p>
      <a
        href="/work/design-system"
        class="group flex items-center uppercase text-sm text-umbra hover:text-opus-illumina"
      >
        <span class="group-hover:underline group-hover:italic">Go to design system</span>
        <span class="material-symbols-outlined" aria-hidden="true">chevron_right</span>
      </a>
    </div>
  </div>
</section>

