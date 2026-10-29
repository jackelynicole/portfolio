<script lang="ts">
  import Clock from './Clock.svelte';

  interface Props {
    section?: string;
  }

  const { section = 'Work' }: Props = $props();
</script>

<section class="sticky top-0 flex flex-wrap justify-center text-[0.9rem] font-light tracking-tight uppercase p-5 border-b-[0.8px] bg-[#d9d9d9] dark:bg-[#282723]">
  <span>Ars Sans Ego<strong class="font-semibold p-2 ">{section}</strong> </span>
  <Clock />
</section>
