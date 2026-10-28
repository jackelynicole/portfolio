<script lang="ts">
    import wayneMetro from '#lib/assets/hero-images/wayne-metro.png';
    import PageHeader from '../../../lib/components/PageHeader.svelte';
</script>

<svelte:head>
  <title>Wayne Metropolitan - Jackelyn Toral</title>
  <meta name="description" content="Case study on Wayne Metropolitan Community Action Agency, created during the Apple Developer Academy." />
</svelte:head>

<section class="wayne-metro">
    <PageHeader section="Wayne Metropolitan" />
    <div class="p-5">
        <p class="heading text-5xl leading-14 font-normal tracking-tight text-[#3c352a] dark:text-[#cfcabd]">Wayne Metropolitan Community Action Agency</p>
        <div class="subheading pb-5 italic font-medium flex justify-between pt-2">
            <p>Apple Developer Academy</p>
            <p>February 2026 - Present</p>
        </div>
        <enhanced:img class="border-[0.8px] border-[light-dark(#3c352a,#908f8a)]" src={wayneMetro} alt="Wayne Metro hero image" />
    </div>
</section>
