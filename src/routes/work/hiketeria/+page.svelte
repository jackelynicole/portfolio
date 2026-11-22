<script lang="ts">
  import hiketeria from '#lib/assets/hero-images/hiketeria.svg';
  import PageHeader from '../../../lib/components/PageHeader.svelte';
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
        <p class="heading text-5xl font-normal italic tracking-tight text-[#3c352a] dark:text-[#cfcabd]">Coming Soon</p>
        <div class="subheading pb-5 font-medium flex italic justify-between pt-2">
            <p>Detroit, MI</p>
            <p>2026</p>
        </div>

        <enhanced:img class="block w-full h-auto border-[0.8px] border-[light-dark(#3c352a,#908f8a)]" src={hiketeria} alt="Boca del diablo" />
         <p class="pt-5 italic">Check back for an update</p>
    </div>
        

</section>
