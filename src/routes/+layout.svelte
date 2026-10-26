<script lang="ts">
  import './layout.css';
  import { page } from '$app/state';
  import Navigation from '../lib/components/Navigation.svelte';
  import CursorLabel from '#lib/components/CursorLabel.svelte';

  const { children } = $props();
</script>


<div class="app min-h-screen sm:grid sm:grid-cols-[clamp(350px,20vw,375px)_minmax(0,1fr)]">
  <Navigation currentPath={page.url.pathname} />
  <CursorLabel />
  <main class="page min-w-0">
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
