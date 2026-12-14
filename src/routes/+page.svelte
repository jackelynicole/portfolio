<script lang="ts">
  import heroHome from '#lib/assets/branding/hero-home.png';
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
  <div class="p-5">
    <div class="h-[30dvh]"></div>
    <div class="pb-5">
      <Masthead weather={data.weather} quotes={data.quotes} />
    </div>


    <div class="px-5 pt-5 pb-5 bg-[#e9e8e5dd] dark:bg-[#3e3a36dd] border-[0.8px] border-[light-dark(#3c352a,#908f8a)]">
      <div class="flex items-end justify-between">
        <p class="text-2xl font-medium text-[#3c352a] dark:text-[#cfcabd]">Featured Projects</p>

        <a
          href="/work"
          class="group flex items-center uppercase text-sm text-[#6A6864] hover:text-[#3c352a] dark:text-[#8C8373] dark:hover:text-[#cfcabd]"
        >
          <span class="group-hover:underline group-hover:italic">See all work</span>
          <span class="material-symbols-outlined" aria-hidden="true">chevron_right</span>
        </a>
      </div>
      <div use:revealOnScroll class="grid grid-cols-1 gap-5 pt-2 min-[444px]:grid-cols-2">
        {#each featured as project (project.slug)}
          <ProjectCard {project} />
        {/each}
      </div>
    </div>
  </div>
</section>

