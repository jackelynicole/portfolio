<script lang="ts">
  import ProjectCard from '#lib/components/ProjectCard.svelte';
  import { projects } from '#lib/data/projects.ts';
</script>

<svelte:head>
  <title>Work - Jackelyn Toral</title>
  <meta name="description" content="Work page for Jackelyn Toral's portfolio." />
</svelte:head>

<h1 class="sr-only">Work</h1>


<div class="p-5 grid grid-cols-1 gap-5 min-[444px]:grid-cols-2">
  {#each projects as project (project.slug)}
    <ProjectCard {project} />
  {/each}
</div>