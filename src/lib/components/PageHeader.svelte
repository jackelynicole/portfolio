<script lang="ts">
  import Clock from './Clock.svelte';

  interface Props {
    section?: string;
    showBack?: boolean;
  }

  const { section = 'Work', showBack = true }: Props = $props();

  function goBack(): void {
    history.back();
  }
</script>

<section class="sticky z-50 top-0 flex flex-wrap justify-center text-[0.95rem] font-light tracking-tight uppercase p-5 border-b-[0.8px] bg-pagina">
  {#if showBack}
    <button
      type="button"
      onclick={goBack}
      class="absolute uppercase font-light top-1/2 left-3 flex -translate-y-1/2 items-center max-[777px]:hidden"
    >
      <span class="material-symbols-outlined" aria-hidden="true">chevron_left</span>
      <span class="max-sm:sr-only hover:underline hover:italic">Back</span>
    </button>
  {/if}
  <span>Jackelyn Toral<strong class="font-semibold p-2 text-opus-illumina">{section}</strong> </span>
  <Clock />
</section>

