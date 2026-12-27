<script lang="ts">
    import playGround from '#lib/assets/branding/play-hero.png';
    import PageHeader from '../../lib/components/PageHeader.svelte';
    import spiralDark from '#lib/assets/oracles/spiral-dark.svg';
    import spiralLight from '#lib/assets/oracles/spiral-light.svg';
    import teeth from '#lib/assets/boca-del-diablo/teeth.svg';
    import teethSwitch from '#lib/assets/boca-del-diablo/teeth-switch.svg';
    import boomDark from '#lib/assets/oracles/boom-dark.svg';
    import boomLight from '#lib/assets/oracles/boom-light.svg';
    import ducks from '#lib/assets/playground/ducks.png';
    import jack from '#lib/assets/playground/jack.svg'
    import OracleOverlay from '#lib/components/OracleOverlay.svelte';

    let overlayOpen = $state(false);
</script>

<svelte:head>
  <title>Playground - Jackelyn Toral</title>
  <meta name="description" content="Experimental area for your discovery." />
</svelte:head>

<section class="playground">
    <PageHeader section="Playground" />
    <img
        class="fixed -z-10 h-auto w-full top-0 object-cover"
        src={playGround}
        alt=""
    />
    <div class="p-5 grid gap-5">
        <div class="p-5 bg-tela border-[0.8px] border-linea">
            <p class="text-2xl text-opus-illumina font-medium italic">Ars Sans Ego presents... a fictitious advertising space to all galore!</p>
            <p class="text-xl">Our viewers are a many, much to unique to truly amount to some contrite numeration, but they typically consist of earnest passerby's,  </p>
        </div>
        <button class="min-h-60 p-5 relative grid border-[0.8px] text-apex-sanguis-ink border-linea bg-apex-sanguis-surface" onclick={() => (overlayOpen = true)}>
            <span class="relative block text-7xl tracking-tighter font-thanatos font-bold italic max-[1200px]:text-6xl max-[777px]:text-5xl">Is a question plauging your mind?</span>
            <p class="text-4xl font-thanatos max-[555px]:text-2xl">Ask the oracles! <span class="text-base italic">(click me)</span></p>
            <picture class="absolute right-5 bottom-5">
                <source srcset={spiralLight} media="(prefers-color-scheme: dark)" />
                <img class="block h-15 w-auto" src={spiralDark} alt="" />
            </picture>
        </button>
        <OracleOverlay bind:open={overlayOpen} />
        <div class="group p-5 bg-apex-mutare-sanguisuga hover:bg-apex-mutare-sanguisuga-hover text-apex-mutare-sanguisuga-opus hover:text-apex-mutare-sanguisuga-opus-hover border-[0.8px] border-linea">
            <img class="justify-self-center h-50 w-50 group-hover:hidden" src={teeth} alt="" />
            <img class="justify-self-center h-50 w-50 hidden group-hover:block" src={teethSwitch} alt="" />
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
                <picture class="block justify-self-center">
                    <source srcset={boomDark} media="(prefers-color-scheme: light)" />
                    <img class="block h-50 w-auto" src={boomLight} alt="" />
                </picture>
                <p class="pt-5 italic">Woefully dreadful innit, that your advertisement isn't here already. Add your advertisement here today? Today!</p>
            </div>
            <div class="p-5 grid grid-cols-2 gap-5 relative overflow-hidden bg-cruentus-200 border-[0.8px] border-linea">
                <img class="justify-self-center h-auto w-auto" src={ducks} alt="" />
                <div class="text-opus-nox flex flex-col justify-between">
                    <div class="text-3xl/6 pb-5 font-semibold">
                        <p>Missing!</p>
                        <p>Children!</p>
                        <p>They're Missing!</p>
                        <p class="text-2xl italic font-normal">Have I mentioned they're missing?</p>
                    </div>
                    <div>
                        <p>Last seen: at the climbing gym.</p>
                        <p class="italic">To the perpetrator: you will be beseeched a lifetime of losing your prized worldly possessions from taking what is mine. </p>
                    </div>
                </div>
            </div> 
        </div>
       <div class="grid gap-5 max-[777px]:grid-cols-1">
            <div class="p-5 relative content-center justify-items-center bg-lux-50 border-[0.8px] border-linea">
                <img class="justify-self-center h-40 w-40" src={jack} alt="" />
                <p class="pt-5 text-opus-nox italic">jack of all trades? not 'round here partner</p>
            </div>
       </div>
    
        
    </div>
</section>


