import type { Card } from './tarot';

// The yes/no spread: shuffle the deck and lay out three stacks of thirteen cards,
// left to right. Each stack is flipped one card at a time. A stack is finished when
// its card is an ace (the ace ends it) or when all thirteen cards are up. The aces
// decide the answer:
//   1 ace:   upright = yes, reversed = no
//   2 aces:  left = immediate outcome, right = final outcome
//   3 aces:  yes
//   0 aces:  no clear answer

export const STACK_SIZE = 13;

export type Dealt = { card: Card; reversed: boolean };

export type Pile = {
  index: 1 | 2 | 3;
  cards: Dealt[];
  endedBy: 'ace' | 'thirteen';
};

export type AceHit = { pile: 1 | 2 | 3; dealt: Dealt; answer: 'yes' | 'no' };

export type YesNoResult = {
  piles: Pile[];
  aces: AceHit[];
  answer: 'yes' | 'no' | 'unclear';
  summary: string;
  detail: string[];
};

export const isAce = (card: Card) => card.type === 'minor' && card.value === 'ace';

function shuffled<T>(items: T[], rng: () => number): T[] {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Shuffles the deck and deals three stacks of thirteen, all face down.
export function dealStacks(deck: Card[], rng: () => number = Math.random): Dealt[][] {
  const order = shuffled(deck, rng);
  return [0, 1, 2].map((p) =>
    order.slice(p * STACK_SIZE, (p + 1) * STACK_SIZE).map((card) => ({ card, reversed: rng() < 0.5 })),
  );
}

// Where a stack stands once `flipped` of its cards are face up.
export function stackState(stack: Dealt[], flipped: number): { done: boolean; endedBy?: 'ace' | 'thirteen' } {
  if (flipped === 0) return { done: false };
  if (isAce(stack[flipped - 1].card)) return { done: true, endedBy: 'ace' };
  if (flipped >= STACK_SIZE) return { done: true, endedBy: 'thirteen' };
  return { done: false };
}

// Turns three finished piles into the answer.
export function interpret(piles: Pile[]): YesNoResult {
  const aces: AceHit[] = piles
    .filter((p) => p.endedBy === 'ace')
    .map((p) => {
      const dealt = p.cards[p.cards.length - 1];
      return { pile: p.index, dealt, answer: dealt.reversed ? 'no' : 'yes' };
    });

  const label = (d: Dealt) => `${d.card.name} (${d.reversed ? 'reversed' : 'upright'})`;

  if (aces.length === 0) {
    return {
      piles,
      aces,
      answer: 'unclear',
      summary: 'No clear answer',
      detail: ['No aces came up in the three piles. Ask again, or wait and shuffle later.'],
    };
  }

  if (aces.length === 1) {
    const [a] = aces;
    return {
      piles,
      aces,
      answer: a.answer,
      summary: a.answer === 'yes' ? 'Yes' : 'No',
      detail: [`One ace: ${label(a.dealt)}. ${a.answer === 'yes' ? 'Upright' : 'Reversed'} means ${a.answer}.`],
    };
  }

  if (aces.length === 2) {
    const [immediate, final] = aces;
    return {
      piles,
      aces,
      answer: final.answer,
      summary: final.answer === 'yes' ? 'Yes' : 'No',
      detail: [
        `Immediate outcome (pile ${immediate.pile}): ${label(immediate.dealt)}, which is ${immediate.answer}.`,
        `Final outcome (pile ${final.pile}): ${label(final.dealt)}, which is ${final.answer}.`,
      ],
    };
  }

  // Three aces, typically yes, whatever their orientation.
  return {
    piles,
    aces,
    answer: 'yes',
    summary: 'Yes',
    detail: [`Three aces: ${aces.map((a) => label(a.dealt)).join(', ')}. Three aces typically mean yes.`],
  };
}
