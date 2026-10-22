<script lang="ts">
  import './layout.css';
  import { page } from '$app/state';
  import Navigation from '../lib/components/Navigation.svelte';
  import CursorLabel from '#lib/components/CursorLabel.svelte';

  const { children } = $props();
</script>


<div class="app grid min-h-screen">
  <Navigation currentPath={page.url.pathname} />
  <CursorLabel />
  <main class="page">
  {@render children()}
  </main>
</div>

<style>
  .app {
    grid-template-columns: clamp(350px, 20vw, 375px) minmax(0, 1fr);
  }

  @media (max-width: 700px) {
    .app {
      display: block;
    }
  }
</style>
