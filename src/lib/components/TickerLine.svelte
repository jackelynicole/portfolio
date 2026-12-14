<script lang="ts">
  export type Quote = {
    symbol: string;
    name: string;
    price: number;
    pct: number;
    yield?: boolean;
  };

  interface Props {
    quotes?: Quote[];
    pending?: boolean;
  }

  const { quotes = [], pending = false }: Props = $props();

  const fmt = new Intl.NumberFormat('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
</script>

{#if pending}
  <div
    class="border-y-[0.8px] border-[light-dark(#3c352a,#908f8a)] py-2 text-sm uppercase font-[Jost]"
    aria-hidden="true"
  >
    <span class="invisible flex items-center gap-1">
      &nbsp;<span class="material-symbols-outlined">arrow_drop_up</span>
    </span>
  </div>
{:else if quotes.length}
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