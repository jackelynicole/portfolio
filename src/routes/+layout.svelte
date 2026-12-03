<script lang="ts">
  import './layout.css';
  import { page } from '$app/state';
  import { nav } from '../lib/nav.svelte';
  import Navigation from '../lib/components/Navigation.svelte';
  import CursorLabel from '#lib/components/CursorLabel.svelte';
  
  const { children } = $props();
  const isCaseStudy = $derived(/^\/work\/[^/]+/.test(page.url.pathname));

  $effect(() => {
    nav.collapsed = isCaseStudy;
  });
</script>


<div
  class="app min-h-screen sidebar:grid sidebar:grid-cols-[var(--nav-w)_minmax(0,1fr)] sidebar:transition-[grid-template-columns] sidebar:duration-300"
  style:--nav-w={nav.collapsed ? '5rem' : 'clamp(350px, 20vw, 375px)'}
>
  <Navigation currentPath={page.url.pathname} />
  <CursorLabel />
  <main class="page min-w-0">
    {@render children()}
  </main>
</div>

<!-- <style>
  .app {
    grid-template-columns: clamp(350px, 20vw, 375px) minmax(0, 1fr);
  }

  /* @media (max-width: 700px) {
    .app {
      display: block;
    }
  } */

  @media (min-width: 700px) {
    .app {
      display: grid;
      grid-template-columns: var(--nav-w) minmax(0, 1fr);
      transition: grid-template-columns 300ms;
    }
  }
</style> -->
