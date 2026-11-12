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

<section class="sticky top-0 flex flex-wrap justify-center text-[0.95rem] font-light tracking-tight uppercase p-5 border-b-[0.8px] bg-[#d9d9d9] dark:bg-[#282723]">
  {#if showBack}
    <button
      type="button"
      onclick={goBack}
      class="absolute uppercase font-normal top-1/2 left-3 flex -translate-y-1/2 items-center text-[#6A6864] dark:text-[#8C8373] hover:text-[#3c352a] hover:dark:text-[#cfcabd] max-[777px]:hidden"
    >
      <span class="material-symbols-outlined" aria-hidden="true">chevron_left</span>
      <span class="max-sm:sr-only hover:underline hover:italic">Back</span>
    </button>
  {/if}
  <span>Jackelyn Toral<strong class="font-semibold p-2 ">{section}</strong> </span>
  <Clock />
</section>

