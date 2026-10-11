<script lang="ts">
  import type { Project } from '../data/projects';

  interface Props {
    project: Project;
  }

  const { project }: Props = $props();
</script>

<a class="project-card flex flex-col bg-[#e9e8e5] dark:bg-[#3e3a36] text-[#3c352a] dark:text-[#aba9a5] border-[0.8px] border-[light-dark(#3c352a,#908f8a)]" href={`/work/${project.slug}`}>
  {#if project.image}
    <img class="project-card-image" src={project.image} alt="" loading="lazy" />
  {/if}
  <div class="project-card-body flex flex-col flex-1 gap-2 pt-5">
    <h2 class="project-card-title font-medium text-xl/5  text-[#3c352a] dark:text-[#cfcabd]">{project.title}</h2>
    <p class="project-card-summary m-0">{project.summary}</p>
    <span class="project-card-link mt-auto text-sm uppercase pt-5 pb-5" aria-hidden="true">Read More</span>
  </div>
</a>

<style>
  .project-card-image {
    border-bottom: 0.8px solid light-dark(#3c352a, #908f8a);
  }

  .project-card-body {
    padding: 20px 10px 0;
  }

  .project-card-link:hover, .project-card-title:hover {
    text-decoration: underline;
  }
</style>