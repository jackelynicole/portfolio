<script lang="ts">
  import ProjectCard from '#lib/components/ProjectCard.svelte';
  import { projects } from '#lib/data/projects.ts';
  import PageHeader from '../../lib/components/PageHeader.svelte';
  import { revealOnScroll } from '#lib/actions/revealOnScroll.ts';
</script>

<svelte:head>
  <title>Work - Jackelyn Toral</title>
  <meta name="description" content="Work page for Jackelyn Toral's portfolio." />
</svelte:head>

<section class="work-grid">
  <div class="sticky top-0 right-0 left-0 z-10 sm:left-[clamp(350px,20vw,375px)]">
        <PageHeader section="work" />
    </div>
  <div class="p-5">
    <div use:revealOnScroll class="grid grid-cols-1 gap-5 min-[444px]:grid-cols-2">
      {#each projects as project (project.slug)}
        <ProjectCard {project} distort={false}/>
      {/each}
    </div>
  </div>
</section>

