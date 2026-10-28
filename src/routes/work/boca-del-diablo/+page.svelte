<script lang="ts">
    import surpriseSurprise from '#lib/assets/hero-images/surprise-surprise.png';
    import PageHeader from '../../../lib/components/PageHeader.svelte';
</script>

<svelte:head>
  <title>Boca Del Diablo - Jackelyn Toral</title>
  <meta name="description" content="Case study on Boca Del Diablo." />
</svelte:head>

<section class="boca-del-diablo">
    <div class="sticky top-0 right-0 left-0 z-10 sm:left-[clamp(350px,20vw,375px)]">
        <PageHeader section="Boca del diablo" />
    </div>
    <div class="p-5">
        <p class="heading text-5xl leading-14 font-normal italic tracking-tight text-[#3c352a] dark:text-[#cfcabd]">Coming Soon</p>
        <div class="subheading pb-5 font-medium flex italic justify-between pt-2">
            <p>Los Angeles, CA</p>
            <p>2026</p>
        </div>
        
        <enhanced:img class="border-[0.8px] border-[light-dark(#3c352a,#908f8a)]" src={surpriseSurprise} alt="Boca del diablo hero image" />
        <p class="pt-5 italic">Check back for an update</p>
    </div>
</section>


