import type { Action } from 'svelte/action';

// Tracks the pointer across an element and gives its ::before glow a position
// (--gx, --gy). The glow's colour comes from the lumen token, so it follows the
// colour scheme on its own. Only runs where a fine pointer can hover.
export const cursorGlow: Action<HTMLElement> = (node) => {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

  const move = (e: PointerEvent) => {
    const r = node.getBoundingClientRect();
    node.style.setProperty('--gx', `${e.clientX - r.left}px`);
    node.style.setProperty('--gy', `${e.clientY - r.top}px`);
  };

  node.addEventListener('pointermove', move, { passive: true });
  return {
    destroy() {
      node.removeEventListener('pointermove', move);
    },
  };
};
