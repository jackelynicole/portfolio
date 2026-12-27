<script lang="ts">
  import type { Project } from '../data/projects';
  import { hoverDistort } from '../actions/hoverDistort';

  interface Props {
    project: Project;
    distort?: boolean;
  }

  const { project, distort = true }: Props = $props();

  const noop = (_node: HTMLElement, _params?: { src: string }) => {};
  const distortAction = $derived(distort ? hoverDistort : noop);

  // Follows the system colour scheme, like the light-dark() colour tokens.
  let prefersDark = $state(false);
  $effect(() => {
    const query = window.matchMedia('(prefers-color-scheme: dark)');
    prefersDark = query.matches;
    const onChange = (e: MediaQueryListEvent) => (prefersDark = e.matches);
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  });

  // The image the hover distortion should use: the dark one when it's showing.
  const distortSrc = $derived(prefersDark && project.imageDark ? project.imageDark : project.image);
</script>

<section class="project-card flex flex-col bg-charta text-nox-650 dark:text-lux-250 border-[0.8px] border-linea">
  <a class="" href={`/work/${project.slug}`} data-cursor="Read more on {project.name}">
  {#if project.image}
    <!-- Re-run the distortion when the scheme changes, so its texture matches the image shown. -->
    {#key distortSrc}
      <div
        class="project-card-image relative overflow-hidden"
        use:distortAction={{ src: distortSrc ?? project.image }}
      >
        <picture>
          {#if project.imageDark}
            <source srcset={project.imageDark} media="(prefers-color-scheme: dark)" />
          {/if}
          <img class="block h-auto w-full" src={project.image} width="1600" height="900" loading="lazy" alt="" />
        </picture>
      </div>
    {/key}
  {/if}
  <div class="project-card-body flex flex-col flex-1 py-5 px-2 gap-4">
    <div class="flex justify-between font-jost font-light text-xs uppercase">
      <p>{project.label}</p>
      <p>{project.year}</p>
    </div>
    <div class="gap-5">
      <h2 class="project-card-title font-medium text-xl/5 text-opus-illumina">{project.title}</h2>
      <p class="m-0 pt-1">{project.summary}</p>
    </div>
  </div>
  </a>
</section>


<style>
  .project-card-image {
    border-bottom: 0.8px solid var(--color-linea);
    width: 100%;
    height: auto;
  }
</style>