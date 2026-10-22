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
        <p class="heading text-6xl text-justify font-medium uppercase italic tracking-tight text-[#3c352a] dark:text-[#cfcabd]">Approaching creative endeavors through the lens of hynagogia</p>
        <div class="subheading italic font-semibold flex justify-between pt-2">
            <p>Apple Developer Academy</p>
            <p>February 2026 - Present</p>
        </div>
        <enhanced:img class="pt-5 border-[light-dark(#3c352a,#908f8a)]" src={hypnago} alt="Hypnago hero image" />
    </div>
</section>
