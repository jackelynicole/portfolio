import { json } from '@sveltejs/kit';

async function getKeys() {
  let fmp = process.env.FMP_KEY;
  let fred = process.env.FRED_KEY;

  if ((!fmp || !fred) && import.meta.env.DEV) {
    const { loadEnv } = await import('vite');
    const env = loadEnv('development', process.cwd(), '');
    fmp ??= env.FMP_KEY;
    fred ??= env.FRED_KEY;
  }
  return { fmp, fred };
}

// const env = loadEnv(process.env.NODE_ENV ?? 'development', process.cwd(), '');
// const FMP_KEY = process.env.FMP_KEY ?? env.FMP_KEY;
// const FRED_KEY = process.env.FRED_KEY ?? env.FRED_KEY;

type Item = { symbol: string; name: string; price: number; pct: number; yield?: boolean };

const FRED = [
  { id: 'NASDAQCOM', name: 'NASDAQ' },
  { id: 'SP500', name: 'S&P 500' },
  { id: 'DJIA', name: 'DJIA' },
  { id: 'DGS10', name: '10YR Treasury', yield: true },
  { id: 'DEXMXUS', name: 'USD/MXN' },
];
const STOCKS = ['AAPL', 'NVDA'];
const ORDER = ['NASDAQCOM', 'SP500', 'DJIA', 'AAPL', 'NVDA', 'DGS10', 'DEXMXUS'];

const SLOTS = [
  { h: 9, m: 35 },
  { h: 12, m: 30 },
  { h: 16, m: 5 },
];

const nyParts = (d: Date) => {
  const p = Object.fromEntries(
    new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/New_York',
      year: 'numeric', month: '2-digit', day: '2-digit',
      hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
      weekday: 'short',
    })
      .formatToParts(d)
      .map((x) => [x.type, x.value])
  );
  return {
    date: `${p.year}-${p.month}-${p.day}`,
    mins: Number(p.hour) * 60 + Number(p.minute),
    weekend: p.weekday === 'Sat' || p.weekday === 'Sun',
  };
};

function currentSlot(now = new Date()) {
  const { date, mins, weekend } = nyParts(now);
  if (weekend) return 'last-close';
  let idx = -1;
  SLOTS.forEach((s, i) => { if (mins >= s.h * 60 + s.m) idx = i; });
  return idx === -1 ? 'last-close' : `${date}-${idx}`;
}

function secondsToNextSlot(now = new Date()) {
  const a = nyParts(now);
  for (let add = 5; add < 4 * 24 * 60; add += 5) {
    const b = nyParts(new Date(now.getTime() + add * 60_000));
    if (b.weekend) continue;
    const hit = SLOTS.some(
      (s) => b.mins >= s.h * 60 + s.m && (a.date !== b.date || a.mins < s.h * 60 + s.m)
    );
    if (hit) return Math.max(60, add * 60);
  }
  return 3600;
}

async function fred(f: typeof fetch, s: (typeof FRED)[number], key?: string): Promise<Item> {
  const url =
    `https://api.stlouisfed.org/fred/series/observations?series_id=${s.id}` +
    `&api_key=${key}&file_type=json&sort_order=desc&limit=10`;
  const r = await f(url);
  if (!r.ok) throw new Error(`FRED ${s.id} ${r.status}: ${await r.text()}`);
  const { observations } = await r.json();
  const vals = observations.map((o: any) => parseFloat(o.value)).filter((v: number) => !isNaN(v));
  if (vals.length < 2) throw new Error(`FRED ${s.id}: not enough data`);
  const [latest, prev] = vals;
  return { symbol: s.id, name: s.name, price: latest, pct: ((latest - prev) / prev) * 100, yield: s.yield };
}

async function stock(f: typeof fetch, symbol: string, key?: string): Promise<Item> {
  const r = await f(`https://financialmodelingprep.com/stable/quote?symbol=${symbol}&apikey=${key}`);
  if (!r.ok) throw new Error(`FMP ${symbol} ${r.status}: ${await r.text()}`);
  const [q] = await r.json();
  return { symbol, name: symbol, price: q.price, pct: q.changePercentage };
}

const store = new Map<string, Item>();
let lastSlot = '';

export async function GET({ fetch, setHeaders }) {
  try {
    const { fmp, fred: fredKey } = await getKeys();
    const slot = currentSlot();

    if (slot !== lastSlot) {
      lastSlot = slot;
      const results = await Promise.allSettled([
        ...FRED.map((s) => fred(fetch, s, fredKey)),
        ...STOCKS.map((s) => stock(fetch, s, fmp)),
      ]);
      for (const r of results) {
        if (r.status === 'fulfilled') store.set(r.value.symbol, r.value);
        else console.error(String(r.reason));
      }
    }

    const data = ORDER.map((s) => store.get(s)).filter(Boolean);
    if (data.length) {
      setHeaders({
        'cache-control': `public, s-maxage=${secondsToNextSlot()}, stale-while-revalidate=3600`,
      });
    }
    return json(data);
  } catch (err) {
    console.error(err);
    return json([]);
  }
}