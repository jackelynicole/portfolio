<script lang="ts">
    import garambullo from '#lib/assets/hero-images/garambullo.png';
    import PageHeader from '../../../lib/components/PageHeader.svelte';
</script>

<svelte:head>
  <title>Garambullo - Jackelyn Toral</title>
  <meta name="description" content="Case study on Garambullo." />
</svelte:head>

<section class="garambullo">
    <PageHeader section="garambullo" />
    <div class="p-5">
        <p class="heading text-5xl leading-14 font-normal tracking-tight text-[#3c352a] dark:text-[#cfcabd]">Providing seamless access for menu offerings on the go.</p>
        <div class="subheading pb-5 italic font-medium flex justify-between pt-2">
            <p>San Miguel de Allende, Gto., Mx.</p>
            <p>February 2024 - March 2024</p>
        </div>
        
        <enhanced:img class="border-[0.8px] border-[light-dark(#3c352a,#908f8a)]" src={garambullo} alt="Garambullo hero image" />
    </div>
</section>
