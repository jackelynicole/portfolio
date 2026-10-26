<script module>
  import { defineMeta } from '@storybook/addon-svelte-csf';
  import TickerLine from './TickerLine.svelte';

  const { Story } = defineMeta({
    component: TickerLine,
    title: 'TickerLine',
    tags: ['autodocs'],
    parameters: { layout: 'fullscreen' },
  });

  const sample = [
    { symbol: '^IXIC', name: 'NASDAQ', price: 25955.34, pct: -0.21 },
    { symbol: '^GSPC', name: 'S&P 500', price: 7623.68, pct: -0.52 },
    { symbol: '^DJI', name: 'DJIA', price: 52215.16, pct: -1.23 },
    { symbol: 'AAPL', name: 'AAPL', price: 347.64, pct: -0.02 },
    { symbol: 'NVDA', name: 'NVDA', price: 211.17, pct: 0.1 },
    { symbol: 'US10Y', name: '10YR Treasury', price: 5.09, pct: -0.4, yield: true },
  ];
</script>

<Story name="Default" args={{ quotes: sample }} />

<Story
  name="All up"
  args={{ quotes: sample.map((q) => ({ ...q, pct: Math.abs(q.pct) })) }}
/>