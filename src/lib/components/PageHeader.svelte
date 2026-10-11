<script lang="ts">
  import Clock from './Clock.svelte';

  interface Props {
    section?: string;
  }

  const { section = 'Work' }: Props = $props();
</script>

<header
  class="flex flex-wrap justify-center text-[0.9rem] font-light tracking-tight uppercase pb-2.5"
>
  <span>Ars Sans Ego<strong class="font-medium p-1 ">{section}</strong> </span>
  <Clock />
</header>
