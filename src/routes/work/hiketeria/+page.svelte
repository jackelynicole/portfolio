<script lang="ts">
//   import { onMount } from 'svelte';
//   import { gsap } from 'gsap';
//   import { ScrollTrigger } from 'gsap/ScrollTrigger';
  import hiketeria from '#lib/assets/hero-images/hiketeria.png';
  import PageHeader from '../../../lib/components/PageHeader.svelte';

//   onMount(() => {
//     gsap.registerPlugin(ScrollTrigger);

//     const ctx = gsap.context(() => {
//       const masks = gsap.utils.toArray<HTMLElement>('.hiketeria-img');

//       gsap.to(masks[1], {
//         height: '0%',
//         ease: 'none',
//         scrollTrigger: {
//           trigger: '.revealer',
//           start: 'top top',
//           pin: true,
//           end: '+=100%',
//           scrub: 0.5,
//         },
//       });
//     });

//     return () => ctx.revert();
//   });
</script>

<svelte:head>
  <title>Hiketeria - Jackelyn Toral</title>
  <meta name="description" content="Case study for Hiketeria." />
</svelte:head>

<section class="hiketeria">
    <div class="sticky top-0 right-0 left-0 z-10 sm:left-[clamp(350px,20vw,375px)]">
        <PageHeader section="Hiketeria" />
    </div>

    <div class="p-5">
        <p class="heading text-5xl leading-14 font-normal italic tracking-tight text-[#3c352a] dark:text-[#cfcabd]">Coming Soon</p>
        <div class="subheading pb-5 font-medium flex italic justify-between pt-2">
            <p>Detroit, MI</p>
            <p>2026</p>
        </div>

        <enhanced:img class="border-[0.8px] border-[light-dark(#3c352a,#908f8a)]" src={hiketeria} alt="Boca del diablo hero image" />
         <p class="pt-5 italic">Check back for an update</p>
    </div>
        

</section>
