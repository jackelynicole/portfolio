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
        <p class="heading text-6xl text-justify font-medium italic tracking-tight text-[#3c352a] dark:text-[#cfcabd]">Visions of Hollywood</p>
        <div class="subheading italic font-semibold flex justify-between pt-2">
            <p>Los Angeles, CA</p>
            <p>Concept</p>
        </div>
        
        <enhanced:img class="pt-5" src={surpriseSurprise} alt="Boca del diablo hero image" />
    </div>
</section>


