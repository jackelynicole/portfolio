import type { Action } from 'svelte/action';

export const revealOnScroll: Action<HTMLElement, { selector?: string } | undefined> = (
  node,
  params
) => {
  const selector = params?.selector ?? '.project-card';
  let destroyed = false;
  let cleanup = () => {};

  (async () => {
    const { gsap } = await import('gsap');
    const { ScrollTrigger } = await import('gsap/ScrollTrigger');
    if (destroyed) return;
    gsap.registerPlugin(ScrollTrigger);

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const cards = node.querySelectorAll(selector);
      gsap.set(cards, { opacity: 0, y: 30 });

      ScrollTrigger.batch(cards, {
        start: 'top 90%',
        once: true,
        onEnter: (batch) =>
          gsap.to(batch, {
            opacity: 1,
            y: 0,
            stagger: 0.1,
            duration: 1,
            ease: 'sine.out',
          }),
      });
    });

    cleanup = () => mm.revert();
  })();

  return {
    destroy() {
      destroyed = true;
      cleanup();
    },
  };
};