<script lang="ts">
  import type { Project } from '../data/projects';
  import { hoverDistort } from '../actions/hoverDistort';

  interface Props {
    project: Project;
    distort?: boolean;
  }

  const { project, distort = true }: Props = $props();

  const noop = (_node: HTMLElement, _params?: { src: string }) => {};
  const effect = $derived(distort ? hoverDistort : noop);
</script>

<section class="project-card flex flex-col bg-[#e9e8e5] dark:bg-[#3e3a36] text-[#3c352a] dark:text-[#aba9a5] border-[0.8px] border-[light-dark(#3c352a,#908f8a)]">
  <a class="" href={`/work/${project.slug}`} data-cursor="Read more on {project.name}">
  {#if project.image}
    <div
      class="project-card-image relative overflow-hidden"
      use:effect={{ src: project.image }}
    >
      <img class="block h-auto w-full" src={project.image} alt="" loading="lazy" />
    </div>
  {/if}
  <div class="project-card-body flex flex-col flex-1 py-5 px-2 gap-4">
    <div class="flex justify-between font-[Jost] font-light text-xs uppercase">
      <p>{project.label}</p>
      <p>{project.year}</p>
    </div>
    <div class="gap-5">
      <h2 class="project-card-title font-medium text-xl/5  text-[#3c352a] dark:text-[#cfcabd]">{project.title}</h2>
      <p class="m-0 pt-1">{project.summary}</p>
    </div>
  </div>
  </a>
</section>


<style>
  .project-card-image {
    border-bottom: 0.8px solid light-dark(#3c352a, #908f8a);
    width: 100%;
    height: auto;
  }
</style>