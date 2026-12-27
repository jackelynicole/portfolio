import type { Action } from 'svelte/action';
import type { Texture } from 'three';
import { prefersReducedMotion } from 'svelte/motion';

const vert = `
  varying vec2 vUvCover;
  uniform vec2 uTextureSize;
  uniform vec2 uQuadSize;

  void main() {
    float texR = uTextureSize.x / uTextureSize.y;
    float quadR = uQuadSize.x / uQuadSize.y;
    vec2 s = vec2(1.0);
    if (quadR > texR) { s.y = texR / quadR; } else { s.x = quadR / texR; }
    vUvCover = uv * s + (1.0 - s) * 0.5;
    gl_Position = vec4(position, 1.0);
  }
`;

const frag = `
  precision highp float;
  uniform sampler2D uTexture;
  uniform float uTime;
  uniform float uPointerX;  
  uniform float uStrength;  
  uniform vec3 uBg;
  varying vec2 vUvCover;

  void main() {
    vec2 texCoords = vUvCover;
    float amt = 0.03 * uStrength;
    float t = uTime * 0.8;
    texCoords.y += sin((texCoords.x * 8.0) + t) * amt;
    texCoords.x += cos((texCoords.y * 6.0) - t * 0.8) * amt * 0.6;

    float r = texture2D(uTexture, texCoords + vec2( amt * 0.50 * uPointerX, 0.0)).r;
    float g = texture2D(uTexture, texCoords + vec2( amt * 0.25 * uPointerX, 0.0)).g;
    float b = texture2D(uTexture, texCoords + vec2(-amt * 0.35 * uPointerX, 0.0)).b;
    // Transparent areas of the art show the background colour instead of black.
    float a = texture2D(uTexture, texCoords).a;
    gl_FragColor = vec4(mix(uBg, vec3(r, g, b), a), 1.0);
  }
`;

export const hoverDistort: Action<HTMLElement, { src: string; bg?: string }> = (node, params) => {
  if (
    window.matchMedia('(hover: none)').matches ||
    prefersReducedMotion.current
  ) {
    return;
  }

  const card = (node.closest('.project-card') as HTMLElement | null) ?? node;

  let destroyed = false;

  const stopWaiting = () => {
    card.removeEventListener('pointerenter', start);
    card.removeEventListener('focusin', start);
  };
  let cleanup = stopWaiting;

  async function start() {
    stopWaiting();
    const [{ gsap }, THREE] = await Promise.all([import('gsap'), import('three')]);
    if (destroyed) return;

    const fallbackImg = node.querySelector('img');
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.domElement.style.cssText =
      'position:absolute;inset:0;width:100%;height:100%;display:block;';
    renderer.domElement.setAttribute('aria-hidden', 'true');

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const geom = new THREE.PlaneGeometry(2, 2);

    const uniforms = {
      uTexture: { value: null as Texture | null },
      uTextureSize: { value: new THREE.Vector2(1, 1) },
      uQuadSize: { value: new THREE.Vector2(1, 1) },
      uTime: { value: 0 },
      uPointerX: { value: 0 },
      uStrength: { value: 0 },
      uBg: (() => {
        const c = new THREE.Color(params.bg ?? '#000000');
        return { value: new THREE.Vector3(c.r, c.g, c.b) };
      })(),
    };

    const mat = new THREE.ShaderMaterial({
      uniforms,
      vertexShader: vert,
      fragmentShader: frag,
      transparent: true,
    });
    scene.add(new THREE.Mesh(geom, mat));

    let needsRender = true;
    let texture: Texture | undefined;

    const layout = () => {
      const { width, height } = node.getBoundingClientRect();
      if (!width || !height) return;
      renderer.setSize(width, height, false);
      uniforms.uQuadSize.value.set(width, height);
      needsRender = true;
    };

    new THREE.TextureLoader().load(params.src, (tex) => {
      if (destroyed) return tex.dispose();
      texture = tex;
      uniforms.uTexture.value = tex;
      uniforms.uTextureSize.value.set(tex.image.width, tex.image.height);
      node.appendChild(renderer.domElement);
      if (fallbackImg) fallbackImg.style.opacity = '0';
      layout();
      if (card.matches(':hover, :focus-within')) onEnter();
    });

    const resizeObserver = new ResizeObserver(layout);
    resizeObserver.observe(node);

    // const setStrength = (to: number) =>
    //   gsap.to(uniforms.uStrength, {
    //     value: to,
    //     duration: to ? 0.5 : 0.8,
    //     ease: 'sine.inOut',
    //     overwrite: true,
    //   });

    const setStrength = (to: number) =>
      gsap.to(uniforms.uStrength, {
        value: to,
        duration: to ? 0.5 : 0.8,
        ease: 'sine.inOut',
        overwrite: true,
      });

    const pointerTo = gsap.quickTo(uniforms.uPointerX, 'value', { duration: 0.4, ease: 'power2.out' });

    let settle: ReturnType<typeof gsap.delayedCall> | undefined;
    
    const onEnter = () => {
      settle?.kill();
      setStrength(1);
      settle = gsap.delayedCall(1, () => setStrength(0));
    };
    const onLeave = () => {
      settle?.kill();
      setStrength(0);
      pointerTo(0);
    };
    const onMove = (e: PointerEvent) => {
      const { left, width } = card.getBoundingClientRect();
      pointerTo(((e.clientX - left) / width) * 2 - 1);
    };

    card.addEventListener('pointerenter', onEnter);
    card.addEventListener('pointerleave', onLeave);
    card.addEventListener('pointermove', onMove);
    card.addEventListener('focusin', onEnter);
    card.addEventListener('focusout', onLeave);

    let last = performance.now();
    const tick = (now: number) => {
      const dt = (now - last) * 0.001;
      last = now;
      if (!uniforms.uTexture.value) return;

      const active = uniforms.uStrength.value > 0.001;
      if (!active && !needsRender) return;

      uniforms.uTime.value += dt;
      renderer.render(scene, camera);
      needsRender = active;
    };
    gsap.ticker.add(tick);

    cleanup = () => {
      gsap.ticker.remove(tick);
      gsap.killTweensOf([uniforms.uStrength, uniforms.uPointerX]);
      card.removeEventListener('pointerenter', onEnter);
      card.removeEventListener('pointerleave', onLeave);
      card.removeEventListener('pointermove', onMove);
      card.removeEventListener('focusin', onEnter);
      card.removeEventListener('focusout', onLeave);
      resizeObserver.disconnect();
      texture?.dispose();
      geom.dispose();
      mat.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      renderer.domElement.remove();
      if (fallbackImg) fallbackImg.style.opacity = '';
    };
  }

  card.addEventListener('pointerenter', start);
  card.addEventListener('focusin', start);

  return {
    destroy() {
      destroyed = true;
      cleanup();
    },
  };
};