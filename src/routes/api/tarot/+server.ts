import { json } from '@sveltejs/kit';

const UPSTREAM = 'https://tarotapi.dev/api/v1/cards';

type Card = {
  name: string;
  type: 'major' | 'minor';
  value: string;
  meaning_up: string;
  meaning_rev: string;
};

let deck: Card[] | null = null;

export async function GET({ fetch, setHeaders }) {
  if (!deck) {
    try {
      const r = await fetch(UPSTREAM, { signal: AbortSignal.timeout(5000) });
      if (!r.ok) throw new Error(`tarot API ${r.status}`);
      const { cards } = await r.json();
      deck = cards.map(({ name, type, value, meaning_up, meaning_rev }: Card) => ({
        name,
        type,
        value,
        meaning_up,
        meaning_rev,
      }));
    } catch (err) {
      console.error(err);
      return json({ error: 'unavailable' }, { status: 502 });
    }
  }

  setHeaders({ 'cache-control': 'public, max-age=86400, stale-while-revalidate=604800' });
  return json(deck);
}
