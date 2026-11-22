<script lang="ts">
  import { gsap } from 'gsap';

  const NAMES = ['lv', 'boom', 'swan', 'moon', 'spiral'];
  const urls = import.meta.glob<string>('../assets/oracles/*.svg', {
    eager: true,
    query: '?url',
    import: 'default',
  });
  const urlFor = (name: string, theme: 'light' | 'dark') => urls[`../assets/oracles/${name}-${theme}.svg`];

  let canvas = $state<HTMLCanvasElement>();

  $effect(() => {
    if (!canvas) return;

    const c = canvas;
    const ctx = c.getContext('2d')!;
    const dark = matchMedia('(prefers-color-scheme: dark)');
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

    let cw = 0, ch = 0, radius = 0, unit = 0, dpr = 1;
    let imgs: HTMLImageElement[] = [];
    let tl: gsap.core.Timeline | undefined;

    const particles = Array.from({ length: 99 }, (_, i) => ({
      x: 0, y: 0, scale: 0, rotate: 0, k: i % NAMES.length,
    }));

    function loadImages() {
      const theme = dark.matches ? 'light' : 'dark';
      imgs = NAMES.map((n) => {
        const img = new Image();
        img.onload = draw;
        img.src = urlFor(n, theme);
        return img;
      });
    }

    function draw() {
      particles.sort((a, b) => a.scale - b.scale);
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, c.width, c.height);
      for (const p of particles) {
        const img = imgs[p.k];
        if (!img?.naturalWidth) continue;
        const w = unit * p.scale;
        const h = (w * img.naturalHeight) / img.naturalWidth;
        ctx.setTransform(dpr, 0, 0, dpr, (cw / 2) * dpr, (ch / 2) * dpr);
        ctx.rotate(p.rotate);
        ctx.drawImage(img, p.x, p.y, w, h);
      }
    }

    function resize() {
      dpr = window.devicePixelRatio || 1;
      cw = c.clientWidth;
      ch = c.clientHeight;
      c.width = cw * dpr;
      c.height = ch * dpr;
      radius = Math.max(cw, ch);
      unit = Math.min(Math.max(ch * 0.6, 32), 96);
      tl?.invalidate();
      draw();
    }

    resize();
    loadImages();

    if (reduce) {
      particles.forEach((p, i) => {
        const a = (i / particles.length) * Math.PI * 2;
        p.x = Math.cos(a) * radius * 0.3;
        p.y = Math.sin(a) * radius * 0.3;
        p.scale = 0.9;
      });
      draw();
    } else {
      tl = gsap
        .timeline({ onUpdate: draw })
        .fromTo(
          particles,
          {
            x: (i) => Math.cos((i / particles.length) * Math.PI * 2 * 10 - (Math.PI * 10) / 2) * radius,
            y: (i) => Math.sin((i / particles.length) * Math.PI * 2 * 10 - (Math.PI * 10) / 2) * radius,
            scale: 1.1,
            rotate: 0,
          },
          {
            duration: 7,
            ease: 'sine',
            x: 0,
            y: 0,
            scale: 0.05,
            rotate: -4,
            stagger: { each: -0.05, repeat: -1 },
          },
          0,
        )
        .seek(99);
    }

    const ro = new ResizeObserver(resize);
    ro.observe(c);
    const io = new IntersectionObserver(([e]) => tl?.paused(!e.isIntersecting));
    io.observe(c);
    dark.addEventListener('change', loadImages);

    return () => {
      tl?.kill();
      ro.disconnect();
      io.disconnect();
      dark.removeEventListener('change', loadImages);
    };
  });
</script>

<canvas bind:this={canvas} class="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true"></canvas>