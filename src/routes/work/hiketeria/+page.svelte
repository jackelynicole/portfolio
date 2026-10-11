<script lang="ts">
    import hiketeria from '#lib/assets/hero-images/hikerteria.png';
    import PageHeader from '../../../lib/components/PageHeader.svelte';
</script>

<svelte:head>
  <title>Hiketeria - Jackelyn Toral</title>
  <meta name="description" content="Case study for Hiketeria." />
</svelte:head>

<div class="hiketeria p-5">
    <PageHeader section="hiketeria" />
    <p class="heading text-6xl text-justify font-medium uppercase tracking-tight border-t-5 pt-2  text-[#3c352a] dark:text-[#cfcabd]">Hiketeria</p>
    <div class="subheading font-semibold flex italic justify-between pt-2">
        <p>Detroit</p>
        <p>February 2026 - Present</p>
    </div>
    
    <enhanced:img class="pt-5 border-[light-dark(#3c352a,#908f8a)]" src={hiketeria} alt="Hiketeria hero image" />
</div>