<script module>
  import { defineMeta } from '@storybook/addon-svelte-csf';
  import ProjectCard from './ProjectCard.svelte';
  import { projects } from '../data/projects';

  const { Story } = defineMeta({
    component: ProjectCard,
    title: 'ProjectCard',
    tags: ['autodocs'],
  });

  const bySlug = (slug) => projects.find((p) => p.slug === slug);
</script>

<Story name="Hiketeria" args={{ project: bySlug('hiketeria') }} />
<Story name="Boca del Diablo" args={{ project: bySlug('boca-del-diablo') }} />
<Story name="Capstone" args={{ project: bySlug('capstone') }} />
<Story name="Hypnago" args={{ project: bySlug('hypnago') }} />
<Story name="Garambullo" args={{ project: bySlug('garambullo') }} />
<Story name="Cravefree" args={{ project: bySlug('cravefree') }} />
<Story name="Wayne Metro" args={{ project: bySlug('wayne-metro') }} />

<Story name="Grid" parameters={{ layout: 'fullscreen' }}>
  {#snippet template()}
    <div
      style="display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 20px; padding: 20px;"
    >
      {#each projects as project (project.slug)}
        <ProjectCard {project} />
      {/each}
    </div>
  {/snippet}
</Story>