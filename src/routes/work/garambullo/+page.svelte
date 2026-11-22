<script lang="ts">
    import garambullo from '#lib/assets/hero-images/garambullo.svg';
    import PageHeader from '../../../lib/components/PageHeader.svelte';
    import barra from '#lib/assets/garambullo/barra.svg';
    import comida from '#lib/assets/garambullo/comida.svg';
    import moodboard from '#lib/assets/garambullo/g-moodboard.svg';
    import michi from '#lib/assets/garambullo/michi.svg';
    import patio from '#lib/assets/garambullo/patio.svg';
    import styleguide from '#lib/assets/garambullo/g-styleguide.svg'
    import gHome from '#lib/assets/garambullo/g-home.svg'
    import gMenu from '#lib/assets/garambullo/g-menu.svg'
    import gReserve from '#lib/assets/garambullo/g-reserve.svg'
</script>

<svelte:head>
  <title>Garambullo - Jackelyn Toral</title>
  <meta name="description" content="Case study on Garambullo." />
</svelte:head>

<section class="garambullo">
    <PageHeader section="garambullo" />
    <div class="p-5 pt-10 text-xl">
        <div class="overview px-50 max-[1200px]:px-30 max-[888px]:px-20 max-[555px]:px-0">
            <p class="heading text-5xl font-normal tracking-tight text-[#3c352a] dark:text-[#cfcabd]">Garambullo</p>
            <p class="subheading text-2xl italic font-light">This case study explores the development of a website for Garambullo, a coffee shop in San Miguel de Allende.</p>
            <dl class="flex flex-wrap justify-between py-7 text-lg max-[1300px]:flex-col">
                <div>
                    <dt class="font-semibold text-[#3c352a] dark:text-[#cfcabd]">Role</dt>
                    <dd>UX/UI Designer</dd>
                </div>
                <div>
                    <dt class="font-semibold text-[#3c352a] dark:text-[#cfcabd]">Timeline</dt>
                    <dd>March - April 2024</dd>
                </div>
                <div>
                    <dt class="font-semibold text-[#3c352a] dark:text-[#cfcabd]">Skills</dt>
                    <dd>Web Design, Accessibility</dd>
                </div>
                <div>
                    <dt class="font-semibold text-[#3c352a] dark:text-[#cfcabd]">Tools</dt>
                    <dd>Figma, Figjam</dd>
                </div>
            </dl>
        </div>
        
        <enhanced:img class="block w-full h-auto border-[0.8px] border-[light-dark(#3c352a,#908f8a)]" src={garambullo} alt="Garambullo hero" />
        
        <div class="grid gap-5 py-10 px-50 max-[1200px]:px-30 max-[888px]:px-20 max-[555px]:px-0">
            <p>Nestled in the central region of Mexico, San Miguel de Allende is a picturesque getaway that captures the hearts of tourists and locals alike. Even prior to being declared a <a class="hover:underline text-blue-500" href="https://whc.unesco.org/en/list/1274">UNESCO Protected Heritage Site</a>, the city is not a stranger to a myriad of visitors that come looking for experiences of all kinds. Whether it be marveling at the Mexican baroque architecture, traversing the intricate maze that is the Mercado de Artesanias, or simply window shopping through the art galleries stationed throughout town, there are many ways of spending your day. And when visitors need a quick pause from their sightseeing day, San Miguel de Allende hosts plentiful culinary destinations.</p>
            <p>Just steps away from Mercado Ignacio Ramirez, you should find Garambullo Fonda Gourmet, a culinary urban oasis that caters to patrons looking for an elevated breakfast experience. Their menu spans from traditional Mexican breakfast cuisine to a fusion of modern delight, in addition to having pastries sourced from local bakeries.</p>
        </div>
        
        <div class="grid grid-cols-3 gap-5 items-start text-base">
            <figure class="flex flex-col gap-2">
                <img
                class="block h-auto w-full border-[0.8px] border-[light-dark(#3c352a,#908f8a)]"
                src={michi}
                alt="Cat perched over bookshelf."
                />
                <figcaption class="flex flex-wrap gap-1 font-medium">Oma overseeing patrons from above.</figcaption>
            </figure>

            <figure class="col-span-2 flex flex-col gap-2">
                <img
                class="block h-auto w-full border-[0.8px] border-[light-dark(#3c352a,#908f8a)]"
                src={barra}
                alt="Customers ordering from coffee shop counter."
                />
                <figcaption class="flex flex-wrap gap-1 font-medium">Customers browsing menu at counter.<span class="font-extralight">Fernando Herrera</span></figcaption>
            </figure>
        </div>

        <div class="grid gap-5 px-50 py-10 max-[1200px]:px-30 max-[888px]:px-20 max-[555px]:px-0">
            <p>Garambullo is also pet friendly, granted that said furry companions heed the likes of Oma, the resident cat of the shop.</p>
            <p>San Miguel de Allende has over 2 million tourists yearly, thus being able to cater to the needs of Garambullo's website users meant having a greater understanding of what their needs look like. Our primary audience is users on the go, which stressed the importance of mobile first. In addition, having dual language options for Spanish and English users alike.</p>

        </div>

        <div class="grid grid-cols-3 items-start gap-5 text-base">
            <figure class="col-span-2 flex flex-col gap-2">
                <img
                class="block h-auto w-full border-[0.8px] border-[light-dark(#3c352a,#908f8a)]"
                src={comida}
                alt="Customers ordering from coffee shop counter."
                />
                <figcaption class="flex flex-wrap gap-1 font-medium">Poached eggs with a side of beans and garnish.<span class="font-extralight">Luis Rodriguez</span></figcaption>
            </figure>
            <figure class="flex flex-col gap-2">
                <img
                class="block h-auto w-full border-[0.8px] border-[light-dark(#3c352a,#908f8a)]"
                src={patio}
                alt="Cat perched over bookshelf."
                />
                <figcaption class="flex flex-wrap gap-1 font-medium">Interior courtyard.<span class="font-extralight">Graham Reynolds</span></figcaption>
            </figure>
        </div>
        
        <div class="py-10 px-50 max-[1200px]:px-30 max-[888px]:px-20 max-[555px]:px-0">
            <p class="text-2xl font-medium text-[#3c352a] dark:text-[#cfcabd]">Building an Identity for Garambullo</p>
            <div class="grid gap-5">
                <p>Garambullo, the term, stems from the berry that grows from the nopal/cacti, thus when making the identity of the website, we wanted to hone in on the natura of the concept. For the mood board we had the following:</p>
                <p class="italic">"A vibrant fusion where industrial rusticity meets Mexican baroque. The palette juxtaposes earthy, organic tones of linen, moss, and wood with bold accents of magenta and coral, creating a space that feels both grounded and alive with color inspired by local flora."</p> 
            </div>
        </div>

        <enhanced:img class="block h-auto w-full border-[0.8px] border-[light-dark(#3c352a,#908f8a)]" src={moodboard} alt="moodboard" />

        <div class="py-10 px-50 max-[1200px]:px-30 max-[888px]:px-20 max-[555px]:px-0">
            <p class="text-2xl font-medium text-[#3c352a] dark:text-[#cfcabd]">Style Guide</p>
            <div class="grid gap-5">
                <p>The visual identity was meticulously crafted to create a seamless transition from the physical shop to the digital experience. The typography pair of Arvo and Quicksand was selected to directly mirror the fonts used on the storefront and menu, ensuring immediate brand recognition and cohesion.</p> 
                <p>The color palette is built on a foundation of authentic brand cues and accessible contrast. The vibrant Magenta (#890058), established as the brand's primary color in their existing marketing, serves as the key accent. This was balanced with earthy, organic tones pulled directly from the moodboard: a warm Linen (#D4CCC7), a deep Moss (#4A5711), and a rich, near-black Charcoal (#150F21).</p>
            </div>
        </div>

        <img class="block w-auto h-full border-[0.8px] border-[light-dark(#3c352a,#908f8a)]" src={styleguide} alt="style guide" />

        <div class="py-10 px-50 max-[1200px]:px-30 max-[888px]:px-20 max-[555px]:px-0">
            <p class="text-2xl font-medium text-[#3c352a] dark:text-[#cfcabd]">Wireframes</p>
            <p>We mapped out the primary functions of the web application, honing in on menu offerings, reservations and private events page, and invoice request page.</p> 
        </div>
        
        <iframe title="wireframe" class="border-[0.8px] border-[light-dark(#3c352a,#908f8a)]" width="100%" height="550" src="https://embed.figma.com/design/q6sHAVNuLnJqovQoIEjDeU/Garambullo?node-id=0-1&embed-host=share" allowfullscreen></iframe>

        <div class="py-10 px-50 max-[1200px]:px-30 max-[888px]:px-20 max-[555px]:px-0">
            <p class="text-2xl font-medium text-[#3c352a] dark:text-[#cfcabd]">Screens</p>
            <p>Check out Garambullo, featuring ample touch targets, high-contrast labels, and a clear hierarchy to enable effortless navigation and selection on mobile devices.</p> 
        </div>

        <enhanced:img class="border-[0.8px] border-[light-dark(#3c352a,#908f8a)]" src={gHome} alt="Garambullo hero" />

        <div class="pt-5 grid grid-cols-2 items-start gap-5 text-base">

            <enhanced:img class="border-[0.8px] border-[light-dark(#3c352a,#908f8a)]" src={gMenu} alt="Garambullo hero" />
            <enhanced:img class="border-[0.8px] border-[light-dark(#3c352a,#908f8a)]" src={gReserve} alt="Garambullo hero" />

            <!-- <figure class="flex flex-col gap-2">
                <img
                class="block h-auto w-full border-[0.8px] border-[light-dark(#3c352a,#908f8a)]"
                src={gReserve}
                alt="Customers ordering from coffee shop counter."
                />
                <figcaption class="flex flex-wrap gap-1 font-medium">Home page.</figcaption>
            </figure>
            <figure class="flex flex-col gap-2">
                <img
                class="block h-auto w-full border-[0.8px] border-[light-dark(#3c352a,#908f8a)]"
                src={gMenu}
                alt="Cat perched over bookshelf."
                />
                <figcaption class="flex flex-wrap gap-1 font-medium">Menu page.</figcaption>
            </figure> -->
        </div>
    </div>
</section>
