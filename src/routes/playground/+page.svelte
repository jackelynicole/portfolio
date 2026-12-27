<script lang="ts">
    import playGround from '#lib/assets/branding/play-hero.webp';
    import PageHeader from '../../lib/components/PageHeader.svelte';
    import spiralDark from '#lib/assets/oracles/spiral-dark.svg';
    import spiralLight from '#lib/assets/oracles/spiral-light.svg';
    import teeth from '#lib/assets/boca-del-diablo/teeth.svg';
    import teethSwitch from '#lib/assets/boca-del-diablo/teeth-switch.svg';
    import boomDark from '#lib/assets/oracles/boom-dark.svg';
    import boomLight from '#lib/assets/oracles/boom-light.svg';
    import ducks from '#lib/assets/playground/ducks.png';
    import jackDark from '#lib/assets/playground/jack-dark.svg'
    import jackLight from '#lib/assets/playground/jack-light.svg'
    import OracleOverlay from '#lib/components/OracleOverlay.svelte';
    import { gsap } from 'gsap';

    let overlayOpen = $state(false);

    const REACH = 300;
    const PUSH = 120;
    function evadeMove(e: PointerEvent) {
        if (e.pointerType !== 'mouse') return;
        if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        const card = e.currentTarget as HTMLElement;
        const img = card.querySelector<HTMLElement>('[data-evade]');
        if (!img) return;

        const c = card.getBoundingClientRect();
        const cx = c.left + img.offsetLeft + img.offsetWidth / 2;
        const cy = c.top + img.offsetTop + img.offsetHeight / 2;
        const dx = e.clientX - cx;
        const dy = e.clientY - cy;
        const dist = Math.hypot(dx, dy) || 1;

        let x = 0;
        let y = 0;
        if (dist < REACH) {
            const push = ((REACH - dist) / REACH) * PUSH;
            x = (-dx / dist) * push;
            y = (-dy / dist) * push;
        }

        const minX = 4 - img.offsetLeft;
        const maxX = card.clientWidth - img.offsetLeft - img.offsetWidth - 4;
        const minY = 4 - img.offsetTop;
        const maxY = card.clientHeight - img.offsetTop - img.offsetHeight - 4;
        x = Math.min(maxX, Math.max(minX, x));
        y = Math.min(maxY, Math.max(minY, y));

        gsap.to(img, { x, y, duration: 0.5, ease: 'power3.out', overwrite: 'auto' });
    }

    function drainIn(e: PointerEvent) {
        if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        gsap.to(e.currentTarget as HTMLElement, {
            rotation: 620,
            scale: 0,
            duration: 2.4,
            ease: 'power2.in',
            overwrite: 'auto',
        });
    }

    function drainOut(e: PointerEvent) {
        gsap.to(e.currentTarget as HTMLElement, {
            rotation: 0,
            scale: 1,
            duration: 0.6,
            ease: 'power2.out',
            overwrite: 'auto',
        });
    }

    function evadeReset(e: PointerEvent) {
        const img = (e.currentTarget as HTMLElement).querySelector<HTMLElement>('[data-evade]');
        if (img) gsap.to(img, { x: 0, y: 0, duration: 0.8, ease: 'power3.out', overwrite: 'auto' });
    }

    let bocaAlt = $state(false);
    // While the pointer is over the card, the switch holds still.
    let bocaHover = $state(false);
    $effect(() => {
        if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        const id = setInterval(() => {
            if (!bocaHover) bocaAlt = !bocaAlt;
        }, 1500);
        return () => clearInterval(id);
    });
</script>

<svelte:head>
  <title>Playground - Jackelyn Toral</title>
  <meta name="description" content="Experimental area for your discovery." />
</svelte:head>

<section class="playground">
    <PageHeader section="Playground" />
    <img
        class="fixed inset-0 -z-10 h-dvh w-full object-cover"
        src={playGround}
        alt=""
    />
    <div class="p-5 grid gap-5">
        <div class="p-5 bg-tela border-[0.8px] border-linea">
            <p class="text-2xl text-opus-illumina font-medium italic">Ars Sans Ego presents... a fictitious advertising space to all galore!</p>
            <p class="text-base/5">Our viewers are many, much too unique to truly amount to some trite numeration, but they typically consist of earnest passersby, the casual querent looking for answers to their woes, people looking to make a bang, or anyone with an inkling of curiosity, looking for new marvels served with a bit of tongue in cheek. </p>
        </div>
        <button class="min-h-60 p-5 relative grid border-[0.8px] text-apex-sanguis-ink border-linea bg-apex-sanguis-surface" onclick={() => (overlayOpen = true)}>
            <span class="relative block text-7xl tracking-tighter font-thanatos font-bold italic max-[1200px]:text-6xl max-[777px]:text-5xl">Is a question plauging your mind?</span>
            <p class="text-4xl font-thanatos max-[555px]:text-2xl">Ask the oracles! <span class="text-base italic">(click me)</span></p>
            <picture class="absolute right-5 bottom-5">
                <source srcset={spiralLight} media="(prefers-color-scheme: dark)" />
                <img class="block h-15 w-auto motion-safe:animate-[spin_12s_linear_infinite]" src={spiralDark} alt="" />
            </picture>
        </button>
        <OracleOverlay bind:open={overlayOpen} />
        <div role="presentation" onpointerenter={() => (bocaHover = true)} onpointerleave={() => (bocaHover = false)} class="p-5 border-[0.8px] border-linea {bocaAlt ? 'bg-apex-mutare-sanguisuga-hover text-apex-mutare-sanguisuga-opus-hover' : 'bg-apex-mutare-sanguisuga text-apex-mutare-sanguisuga-opus'}">
            <img class="justify-self-center h-50 w-50 {bocaAlt ? 'hidden' : ''}" src={teeth} alt="" />
            <img class="justify-self-center h-50 w-50 {bocaAlt ? '' : 'hidden'}" src={teethSwitch} alt="" />
            <div class="grid grid-cols-2">
                <div class="">
                    <p class="text-2xl pt-10">['boka ðel 'djaβlo] · noun</p>
                    <span class="text-2xl">
                        <ul class="px-5 pt-5 list-decimal">
                            <li>the devil's mouth.</li>
                            <li>once you see it, you can't unsee it.</li>
                        </ul>
                    </span>
                </div>
                <p class="italic content-end text-end">you best hope we're not in your neighborhood</p>
            </div>
        </div>
        <div class="grid grid-cols-2 gap-5 max-[777px]:grid-cols-1">
            <div class="p-5 content-end bg-tela border-[0.8px] border-linea">
                <picture role="presentation" class="block justify-self-center origin-center" onpointerenter={drainIn} onpointerleave={drainOut}>
                    <source srcset={boomDark} media="(prefers-color-scheme: light)" />
                    <img class="block h-50 w-auto" src={boomLight} alt="" />
                </picture>
                <p class="pt-5 text-opus italic">Woefully dreadful innit, that your advertisement isn't here already. Add your advertisement here today? Today!</p>
            </div>
            <div class="p-5 grid grid-cols-2 gap-5 relative overflow-hidden bg-cruentus-200 border-[0.8px] border-linea">
                <img class="justify-self-center h-auto w-auto border-[0.8px] border-linea" src={ducks} alt="" />
                <div class="text-opus-nox flex flex-col justify-between">
                    <div class="text-3xl/7 pb-5 font-semibold">
                        <p>Mis Hijos!</p>
                        <p>They're Missing!</p>
                        <p class="pt-2 text-2xl/5 italic font-normal">Have I mentioned they're missing?</p>
                    </div>
                    <div>
                        <p><strong>Last seen:</strong> at the climbing gym.</p>
                        <p class="italic"><strong>To the perpetrator:</strong> you will be beseeched a lifetime of losing your prized worldly possessions from taking my children from me. </p>
                    </div>
                </div>
            </div> 
        </div>
       <div class="grid gap-5">
            <div role="presentation" class="p-5 relative overflow-hidden content-center justify-items-center bg-tela border-[0.8px] border-linea" onpointermove={evadeMove} onpointerleave={evadeReset}>
                <!-- <img class="justify-self-center h-40 w-40" src={jack} alt="" /> -->
                <picture class="block justify-self-center" data-evade>
                    <source srcset={jackDark} media="(prefers-color-scheme: light)" />
                    <img class="block h-50 w-auto" src={jackLight} alt="" />
                </picture>
                <p class="pt-5 text-opus italic">jack of all trades? not 'round here partner</p>
            </div>
       </div>
    
        
    </div>
</section>


