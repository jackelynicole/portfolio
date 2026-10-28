<script lang="ts">
    import cravefree from '#lib/assets/hero-images/cravefree.png';
    import PageHeader from '../../../lib/components/PageHeader.svelte';
</script>

<svelte:head>
  <title>Cravefree - Jackelyn Toral</title>
  <meta name="description" content="Case study on Cravefree, created during the Apple Developer Academy." />
</svelte:head>

<section class="cravefree">
    <PageHeader section="Cravefree" />
    <div class="p-5">
        <p class="heading text-5xl leading-14 font-normal tracking-tight text-[#3c352a] dark:text-[#cfcabd]">Nictotine Harm Reduction for Gen Z</p>
        <div class="subheading pb-5 italic font-medium flex justify-between pt-2">
        <!-- <p class="heading text-6xl text-justify font-medium italic uppercase tracking-tight text-[#3c352a] dark:text-[#cfcabd]">Nictotine Harm Reduction for Gen Z</p>
        <div class="subheading italic font-semibold flex justify-between pt-2"> -->
            <p>Apple Developer Academy</p>
            <p>January - February 2024</p>
        </div>
        <enhanced:img class="border-[0.8px] border-[light-dark(#3c352a,#908f8a)]" src={cravefree} alt="Cravefree hero image" />
    </div>
</section>
