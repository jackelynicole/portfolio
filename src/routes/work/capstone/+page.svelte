<script lang="ts">
    import capstone from '#lib/assets/hero-images/capstone.png';
    import PageHeader from '../../../lib/components/PageHeader.svelte';
</script>

<svelte:head>
  <title>Capstone - Jackelyn Toral</title>
  <meta name="description" content="Case study on Spatial Reality Capstone, created during the Apple Developer Academy." />
</svelte:head>

<section class="capstone">
    <PageHeader section="Capstone" />
    <div class="p-5">
        <p class="heading text-5xl leading-14 font-normal tracking-tight text-[#3c352a] dark:text-[#cfcabd]">Designing For Spatial Reality Frameworks</p>
        <div class="subheading pb-5 italic font-medium flex justify-between pt-2">
            <p>Apple Developer Academy</p>
            <p>August 2024 - June 2025</p>
        </div>
        <enhanced:img class="border-[0.8px] border-[light-dark(#3c352a,#908f8a)]" src={capstone} alt="Capstone hero image" />
    </div>
</section>
