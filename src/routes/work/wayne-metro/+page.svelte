<script lang="ts">
    import wayneMetro from '#lib/assets/hero-images/wayne-metro.png';
    import PageHeader from '../../../lib/components/PageHeader.svelte';
</script>

<svelte:head>
  <title>Wayne Metro - Jackelyn Toral</title>
  <meta name="description" content="Case study on Wayne Metropolitan Community Action Agency, created during the Apple Developer Academy." />
</svelte:head>

<section class="wayne-metro">
    <PageHeader section="Wayne Metro" />
    <div class="p-5">
        <p class="heading text-6xl text-justify font-medium italic tracking-tight text-[#3c352a] dark:text-[#cfcabd]">Wayne Metropolitan Community Action Agency</p>
        <div class="subheading italic font-semibold flex justify-between pt-2">
            <p>Apple Developer Academy</p>
            <p>February 2026 - Present</p>
        </div>
        <enhanced:img class="pt-5 border-[light-dark(#3c352a,#908f8a)]" src={wayneMetro} alt="Wayne Metro hero image" />
    </div>
</section>
