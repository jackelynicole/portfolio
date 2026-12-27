export type Card = {
  name: string;
  type: 'major' | 'minor';
  value: string;
  meaning_up: string;
  meaning_rev: string;
};

export type Position = 'Past' | 'Present' | 'Future';

export type Reading = {
  position: Position;
  card: Card;
  reversed: boolean;
};

export const POSITIONS: Position[] = ['Past', 'Present', 'Future'];

export function drawSpread(deck: Card[], rng: () => number = Math.random): Reading[] {
  const pool = [...deck];
  return POSITIONS.map((position) => {
    const [card] = pool.splice(Math.floor(rng() * pool.length), 1);
    return { position, card, reversed: rng() < 0.5 };
  });
}

export const meaningOf = (r: Reading) => (r.reversed ? r.card.meaning_rev : r.card.meaning_up);

// Draws one card per label, without repeats, each independently upright or reversed.
export type Placed = { label: string; card: Card; reversed: boolean };

export function drawLabelled(deck: Card[], labels: string[], rng: () => number = Math.random): Placed[] {
  const pool = [...deck];
  return labels.map((label) => {
    const [card] = pool.splice(Math.floor(rng() * pool.length), 1);
    return { label, card, reversed: rng() < 0.5 };
  });
}
