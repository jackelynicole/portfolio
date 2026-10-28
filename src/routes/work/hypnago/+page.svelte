<script lang="ts">
    import hypnago from '#lib/assets/hero-images/hypnago.png';
    import PageHeader from '../../../lib/components/PageHeader.svelte';
</script>

<svelte:head>
  <title>Hypnago - Jackelyn Toral</title>
  <meta name="description" content="Case study on Hypnago, created during the Apple Developer Academy." />
</svelte:head>

<section class="hypnago">
    <PageHeader section="hypnago" />
    <div class="p-5">
        <p class="heading text-5xl leading-14 font-normal tracking-tight text-[#3c352a] dark:text-[#cfcabd]">Approaching Creative Endeavors Through the Lens of Hynagogia</p>
        <div class="subheading pb-5 italic font-medium flex justify-between pt-2">
            <p>Apple Developer Academy</p>
            <p>April 2024 - June 2024</p>
        </div>
        <enhanced:img class="border-[0.8px] border-[light-dark(#3c352a,#908f8a)]" src={hypnago} alt="Hypnago hero image" />
    </div>
</section>
