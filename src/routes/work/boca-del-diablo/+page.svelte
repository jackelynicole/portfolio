<script lang="ts">
    import surpriseSurprise from '#lib/assets/hero-images/surprise-surprise.png';
    import PageHeader from '../../../lib/components/PageHeader.svelte';
</script>

<svelte:head>
  <title>Boca Del Diablo - Jackelyn Toral</title>
  <meta name="description" content="Case study on Boca Del Diablo." />
</svelte:head>

<div class="boca-del-diablo p-5">
<PageHeader section="boca del diablo" />
    <p class="heading text-6xl text-justify font-medium italic pt-2 tracking-tight border-t-5 text-[#3c352a] dark:text-[#cfcabd]">Visions of Hollywood</p>
    <div class="subheading italic font-semibold flex justify-between pt-2">
        <p>Los Angeles, CA</p>
        <p>Concept</p>
    </div>
    <enhanced:img class="pt-5" src={surpriseSurprise} alt="Boca del diablo hero image" />
</div>

