<script lang="ts">
  import { onMount } from 'svelte';

  export type Quote = {
    symbol: string;
    name: string;
    price: number;
    pct: number;
    yield?: boolean;
  };

  interface Props {
    quotes?: Quote[];
  }

  const { quotes: provided }: Props = $props();

  let fetched = $state<Quote[]>([]);
  const quotes = $derived(provided ?? fetched);

  const fmt = new Intl.NumberFormat('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  onMount(async () => {
    if (provided) return;
    try {
      const res = await fetch('/api/quotes');
      if (res.ok) fetched = await res.json();
    } catch {
      // no data, no ticker
    }
  });
</script>

{#if quotes.length}
  <div
    class="relative w-0 min-w-full overflow-x-auto border-y-[0.8px] border-[light-dark(#3c352a,#908f8a)] py-2 text-sm uppercase lining-nums scrollbar-none [&::-webkit-scrollbar]:hidden"
    role="region"
    aria-label="Market data, updated at open, midday and close"
  >
    <ul class="flex w-max min-w-full justify-between gap-x-7 font-[Jost]">
      {#each quotes as q (q.symbol)}
        <li class="flex shrink-0 items-center gap-1 whitespace-nowrap">
          <span class="font-medium text-[#3c352a] dark:text-[#cfcabd]">{q.name}</span>
          <span>{fmt.format(q.price)}{q.yield ? '%' : ''}</span>
          <span class="flex items-center gap-1">
            <span
              class="material-symbols-outlined {q.pct >= 0 ? 'text-green-700' : 'text-red-600'}"
              aria-hidden="true"
            >
              {q.pct >= 0 ? 'arrow_drop_up' : 'arrow_drop_down'}
            </span>
            <span class="sr-only">{q.pct >= 0 ? 'up' : 'down'}</span>
            {fmt.format(Math.abs(q.pct))}%
          </span>
        </li>
      {/each}
    </ul>
  </div>
{/if}