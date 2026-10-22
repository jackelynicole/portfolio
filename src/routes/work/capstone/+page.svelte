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
        <p class="heading text-6xl text-justify font-medium uppercase tracking-tight text-[#3c352a] dark:text-[#cfcabd]">Designing for mixed reality frameworks</p>
        <div class="subheading italic font-semibold flex justify-between pt-2">
            <p>Apple Developer Academy</p>
            <p>August 2024 - June 2025</p>
        </div>
        <enhanced:img class="pt-5 border-[light-dark(#3c352a,#908f8a)]" src={capstone} alt="Capstone hero image" />
    </div>
</section>
