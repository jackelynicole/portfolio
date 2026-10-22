<script lang="ts">
  import { onMount } from 'svelte';

  let wrapper: HTMLDivElement;
  let shape: HTMLDivElement;
  let label = $state('');

  onMount(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let destroyed = false;
    let cleanup = () => {};

    (async () => {
      const { gsap } = await import('gsap');
      if (destroyed) return;

      const OFFSET = 18; 
      gsap.set(wrapper, { autoAlpha: 0, scale: 0.6, transformOrigin: '0% 0%' });

      const xTo = gsap.quickTo(wrapper, 'x', { duration: 0.5, ease: 'power3' });
      const yTo = gsap.quickTo(wrapper, 'y', { duration: 0.5, ease: 'power3' });

      let active = false;
      let lastX = 0;
      let lastY = 0;

      const show = (x: number, y: number) => {
        active = true;
        xTo(x + OFFSET, x + OFFSET);
        yTo(y + OFFSET, y + OFFSET);
        gsap.to(wrapper, {
          autoAlpha: 1,
          scale: 1,
          duration: 0.4,
          ease: 'back.out(2)',
          overwrite: 'auto', 
        });
      };

      const hide = () => {
        active = false;
        gsap.to(wrapper, {
          autoAlpha: 0,
          scale: 0.6,
          duration: 0.25,
          ease: 'power2.in',
          overwrite: 'auto',
        });
      };

      const warp = (dx: number, dy: number) => {
        const vx = Math.min(Math.abs(dx) * 0.02, 0.5);
        const vy = Math.min(Math.abs(dy) * 0.02, 0.5);
        gsap.to(shape, {
          scaleX: 1 + vx - vy * 0.5,
          scaleY: 1 + vy - vx * 0.5,
          skewX: gsap.utils.clamp(-20, 20, dx * 0.15),
          duration: 0.12,
          ease: 'power2.out',
          overwrite: 'auto',
          onComplete: () =>
            gsap.to(shape, {
              scaleX: 1,
              scaleY: 1,
              skewX: 0,
              duration: 0.8,
              ease: 'elastic.out(1, 0.35)',
              overwrite: 'auto',
            }),
        });
      };

      const onMove = (e: PointerEvent) => {
        const el = (e.target as Element | null)?.closest<HTMLElement>('[data-cursor]');

        if (!el) {
          if (active) hide();
          lastX = e.clientX;
          lastY = e.clientY;
          return;
        }

        label = el.dataset.cursor ?? '';
        if (!active) show(e.clientX, e.clientY);

        xTo(e.clientX + OFFSET);
        yTo(e.clientY + OFFSET);
        if (!reduceMotion) warp(e.clientX - lastX, e.clientY - lastY);

        lastX = e.clientX;
        lastY = e.clientY;
      };

      const onLeaveWindow = () => active && hide();

      document.addEventListener('pointermove', onMove, { passive: true });
      document.documentElement.addEventListener('mouseleave', onLeaveWindow);

      cleanup = () => {
        document.removeEventListener('pointermove', onMove);
        document.documentElement.removeEventListener('mouseleave', onLeaveWindow);
        gsap.killTweensOf([wrapper, shape]);
      };
    })();

    return () => {
      destroyed = true;
      cleanup();
    };
  });
</script>

<div
  bind:this={wrapper}
  class="pointer-events-none invisible fixed top-0 left-0 z-50"
  aria-hidden="true"
>
  <div bind:this={shape} class="absolute inset-0 rounded-xs bg-[#3c352a] dark:bg-[#cfcabd] border-[0.8px] border-[light-dark(#3c352a,#908f8a)]"></div>
  <span
    class="relative block px-4 py-2 text-sm tracking-wide whitespace-nowrap text-[#e9e8e5] italic dark:text-[#282723]"
  >
    {label}
  </span>
</div>