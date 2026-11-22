<script lang="ts">
  interface Props {
    open?: boolean;
  }
  let { open = $bindable(false) }: Props = $props();

  let dialog = $state<HTMLDialogElement>();
  let pressedBackdrop = false;

  $effect(() => {
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  });
</script>

<dialog
  bind:this={dialog}
  aria-label="Oracle game"
  onclose={() => (open = false)}
  onpointerdown={(e) => (pressedBackdrop = e.target === dialog)}
  onclick={(e) => {
    if (pressedBackdrop && e.target === dialog) open = false;
  }}
  class="m-auto h-[80dvh] w-[80dvw] border-[0.8px] bg-[#e9e8e5] text-[#3c352a] backdrop:bg-[#4d0b2b84] dark:bg-[#4d0b2b] dark:text-[#cfcabd]"
>
  <div class="relative h-full w-full p-5">
    <button type="button" class="absolute top-5 right-5" aria-label="Close" onclick={() => (open = false)}>
      <span class="material-symbols-outlined opacity-80 hover:opacity-100" aria-hidden="true">close</span>
    </button>

  </div>
</dialog>