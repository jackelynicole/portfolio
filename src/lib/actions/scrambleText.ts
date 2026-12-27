import type { Action } from 'svelte/action';
import { gsap } from 'gsap';

const GLYPHS = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

export const scrambleText: Action<HTMLElement, { text: string; duration?: number }> = (node, params) => {
  let tween: gsap.core.Tween | undefined;
  let target = params.text;

  function run(text: string, duration = 0.9) {
    target = text;
    tween?.kill();
    if (reduced()) {
      node.textContent = text;
      return;
    }
    const state = { p: 0 };
    tween = gsap.to(state, {
      p: 1,
      duration,
      ease: 'power1.out',
      onUpdate: () => {
        const settled = Math.floor(state.p * text.length);
        let out = text.slice(0, settled);
        for (let i = settled; i < text.length; i++) {
          out += text[i] === ' ' ? ' ' : GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        }
        node.textContent = out;
      },
      onComplete: () => {
        node.textContent = text;
      },
    });
  }

  run(params.text, params.duration);

  return {
    update(next) {
      if (next.text !== target) run(next.text, next.duration);
    },
    destroy() {
      tween?.kill();
    },
  };
};
