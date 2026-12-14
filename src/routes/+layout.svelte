<script lang="ts">
  import './layout.css';
  import { page } from '$app/state';
  import { nav, wide } from '../lib/nav.svelte';
  import Navigation from '../lib/components/Navigation.svelte';
  import CursorLabel from '#lib/components/CursorLabel.svelte';
  
  const { children } = $props();
  const isCaseStudy = $derived(/^\/work\/[^/]+/.test(page.url.pathname));

  $effect(() => {
    nav.collapsed = wide.current && isCaseStudy;
  });
</script>

<div
  class="app min-h-screen sidebar:grid sidebar:grid-cols-[var(--nav-w)_minmax(0,1fr)] sidebar:transition-[grid-template-columns] sidebar:duration-300"
  style:--nav-w={nav.collapsed ? '5rem' : 'clamp(350px, 20vw, 375px)'}
>
  <Navigation />
  <CursorLabel />
  <main class="page min-w-0">
    {@render children()}
  </main>
</div>
