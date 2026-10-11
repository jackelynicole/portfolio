<script lang="ts">
  import heroHome from '#lib/assets/branding/hero-home.png';
  import Masthead from '#lib/components/Masthead.svelte';
  import ProjectCard from '#lib/components/ProjectCard.svelte';
  import { projects } from '#lib/data/projects.ts';

  const { data } = $props();
  const featured = projects.filter((p) => p.featured);
</script>

<svelte:head>
  <title>Home - Jackelyn Toral</title>
  <meta name="description" content="Home page for Jackelyn Toral's portfolio." />
</svelte:head>

<enhanced:img
  class="fixed inset-0 -z-10 h-dvh w-full object-cover"
  src={heroHome}
  alt=""
/>

<section class="p-5">
  <div class="h-[50dvh]"></div>
  <div class="pb-5">
    <Masthead weather={data.weather} />
  </div>

  <div class="px-5 pt-5 pb-5 bg-[#e9e8e5dd] dark:bg-[#3e3a36dd] border-[0.8px] border-[light-dark(#3c352a,#908f8a)]">
    <p class="font-semibold text-4xl italic text-[#3c352a] dark:text-[#cfcabd]">Featured Projects</p>
    <div class="grid grid-cols-1 gap-5 pt-5 min-[444px]:grid-cols-2 ">
      {#each featured as project (project.slug)}
        <ProjectCard {project} />
      {/each}
    </div>
  </div>
</section>