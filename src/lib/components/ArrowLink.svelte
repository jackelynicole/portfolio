<script lang="ts">
  interface Props {
    href: string;
    label: string;
  }

  const { href, label }: Props = $props();
</script>

<a {href} class="group flex items-center uppercase text-sm text-umbra hover:text-opus-illumina">
  <span class="group-hover:underline group-hover:italic">{label}</span>
  <span class="material-symbols-outlined" aria-hidden="true">chevron_right</span>
</a>
