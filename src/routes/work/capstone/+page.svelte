<script lang="ts">
    import capstone from '#lib/assets/hero-images/capstone.webp';
    import light from '#lib/assets/capstone/light.webp';
    import dark from '#lib/assets/capstone/dark.webp';
    import PageHeader from '../../../lib/components/PageHeader.svelte';
    import MoreProjects from '#lib/components/MoreProjects.svelte'
    import { projects } from '#lib/data/projects.ts';

    const project = projects.find((p) => p.slug === 'capstone')!;
</script>

<svelte:head>
  <title>Capstone - Jackelyn Toral</title>
  <meta name="description" content="Case study on Spatial Reality Capstone, created during the Apple Developer Academy." />
</svelte:head>

<section class="capstone">
    <PageHeader section="capstone" />
    <div class="p-5 pt-10 text-xl">
        <div class="grid gap-10 px-50 max-[1200px]:px-30 max-[888px]:px-20 max-[555px]:px-0">
            <div class="overview">
                <h1 class="heading text-5xl font-normal tracking-tight text-opus-illumina">{project.title}</h1>
                <p class="pt-3 subheading text-2xl italic font-light lining-nums">{project.summary}</p>
                <dl class="grid grid-cols-4 gap-4 py-10 text-lg max-[1200px]:grid-cols-2 max-[777px]:grid-cols-1">
                    <div>
                        <dt class="font-semibold text-opus-illumina">Role</dt>
                        <dd>UX/UI Designer</dd>
                    </div>
                    <div>
                        <dt class="font-semibold text-opus-illumina">Timeline</dt>
                        <dd>August 2024 - June 2025</dd>
                    </div>
                    <div>
                        <dt class="font-semibold text-opus-illumina">Scope</dt>
                        <dd>UX Research, Spatial Interaction Design, visionOS</dd>
                    </div>
                    <div>
                        <dt class="font-semibold text-opus-illumina">Team</dt>
                        <dd>Project Manager, UX Designer, 3 Developers</dd>
                    </div>
                </dl>
                <figure class="flex flex-col gap-2">
                    <img
                        class="block h-auto w-full border-[0.8px] border-linea"
                        src={capstone}
                        alt="street-level buildings with the glass window in front"
                    />
                    <figcaption class="flex flex-wrap gap-1 text-lg font-normal italic">Illustrative capture of the spatial window over a high-contrast urban background.</figcaption>
                </figure>
                <p class="pt-5 text-xl italic">The following case study provides a high-level overview of my role, research considerations, and what I learned from designing for spatial experiences.</p>
            </div>
            <div class="introduction">
                <h2 class="text-caput font-medium text-opus-illumina">Introduction</h2>
                <p class="pb-5">The Renaissance Post-Academy Program extends the Academy's challenge-based learning framework by pairing learners with internal and external projects. I was on the spatial computing team, where my role focused on UX Research and Spatial Interface Design.</p>
                <p>Our central challenge was adapting an existing augmented reality interface for a spatial environment, where digital information must coexist with the user's physical surroundings rather than compete with them. We needed to understand how users interacted with mixed reality platforms and leverage those insights to inform how our team approached building an application for spatial computing. </p>
            </div>
            <div class="contributions">
                <h2 class="text-caput font-medium text-opus-illumina">Contributions</h2>
                <p class="pb-5">My role was to conduct mixed-reality research to understand how users interacted with spatial experiences, and to synthesize those findings into design components for a visionOS integration. The existing approach used augmented reality, which made it difficult for users to simultaneously interact with their physical and virtual environments. Moving into mixed reality meant reconsidering how the existing augmented reality design would work in spatial computing.</p>
                <p class="pb-5">Designing for spatial interfaces is fundamentally different from traditional screen-based products because users interact primarily through eye and hand tracking. In visionOS, passthrough allows virtual information to exist alongside the user's actual environment, which meant that the interface must remain legible and usable without obscuring or competing with the physical environment.</p>
                <p class="pb-3">This introduced a number of considerations when revisiting the existing design patterns:</p>
                <div class="grid grid-cols-3 gap-5  max-[777px]:grid-cols-1">
					<div>
						<p class="p-4 h-25 content-center text-center italic whitespace-pre-wrap border-[0.8px] border-linea bg-charta"><span>Visibility against a changing environment.</span></p>
						<p class="pt-3 text-nota/6">Information had to stay visible against a shifting background. Adapting the design to use the native vibrancy and glass materials of visionOS was key to keeping the interface readable.</p>
					</div>
					<div>
						<p class="p-4 h-25 content-center text-center italic whitespace-pre-wrap border-[0.8px] border-linea bg-charta"><span>Color as a constrained resource.</span></p>
						<p class="pt-3 text-nota/6">Rather than using color decoratively, we reserved stronger color treatments for data points outside nominal thresholds. This kept the meaning of those signals intact while the interface stayed restrained.</p>
					</div>
                    <div>
						<p class="p-4 h-25 content-center text-center italic whitespace-pre-wrap border-[0.8px] border-linea bg-charta"><span>Dashboard in a fixed-position window.</span></p>
						<p class="pt-3 text-nota/6">I adapted an existing dashboard into a fixed-position visionOS window, building reusable components and a design system integration that aligned technical and client specifications.</p>
					</div>
				</div>
            </div>
            <div class="design">
                <h2 class="text-caput font-medium text-opus-illumina">Design system: components and layering</h2>
                <p class="pb-5">The client asked for a structure similar to web design tokens: named, reusable values for color, material, spacing, and type that engineers could reference directly. In practice it was a component-based structure, and I mapped the dashboard's visual language onto that structure and then tested it in visionOS.</p>
                <h3 class="text-subcaput font-medium text-opus-illumina">Color and window vibrancy</h3>
                <p class="pb-5">Color had to be utilized as a heavily constrained resource; it was reserved for severity so a strong color signaled a value outside its nominal range. Gaze also shaped how content was grouped. Data points needed to be easy to identify when the user looked at them, so a section receiving eye attention would darken and become more opaque, confirming that the user was seeing and interacting with the window. Sections with higher levels of alert would remain prominent even when users weren't directly looking at them. </p>
                <h3 class="text-subcaput font-medium text-opus-illumina">Glass background</h3>
                <p>A visionOS window sits in the user's physical space, so glass carries much of the structure that color and shadow carry on a flat screen. With more glass and less color, every element had to earn its place. I built the window on the system glass material and tested:</p>
                <ul class="list-disc px-5">
                    <li>Legibility against passthrough, over bright and dark rooms</li>
                    <li>Layer order: primary data on the glass, secondary controls in a separate layer, and navigation in ornaments</li>
                    <li>Depth: how far content could sit from the window plane before it felt detached or too hard to focus on</li>
                </ul>
                <p class="py-5">I tested each variant in visionOS and recorded the rules that came out of it, such as opacity and depth of each individual content section and how much white space to leave within the section. The window has a thin edge highlight that keeps its boundary visible when the background is close in tone to the glass. </p>
                <p class="pb-5">Figuring out depth took a lot of time; it was rather hard because I was constantly transitioning between Figma and comparing it to its backgrounds to see if it worked the way I wanted it to or not. Ultimately I found that both the background of each section would increase in opacity if more dire, and have more translucence if it was nominal or negligible. Text used two colors: one for body text, and a brighter one for current and previous changes in state.</p>
                <h3 class="text-subcaput font-medium text-opus-illumina">Light and dark environments</h3>
                <p class="pb-5">Because the panel has to work in both conditions, I tested the window against bright and dark environments before settling on layer values. Over bright surfaces, the glass lightened and reduced contrast, so secondary text started to wash out. Over dark surfaces, the panel took on a cooler, heavier tone, and highlights that were subtle in bright light became more prominent.</p>
                <div class="grid grid-cols-2 gap-5 max-[777px]:grid-cols-1">
                    <figure>
                        <img class="block w-full h-auto border-[0.8px] border-linea" src={light} alt="light pass-through" />
                        <figcaption class="pt-3 text-nota/6 italic">The glass panel over a bright environment; the material picks up light from the background, so the surface reads lighter and softer.</figcaption>
                    </figure>
                    <figure>
                        <img class="block w-full h-auto border-[0.8px] border-linea" src={dark} alt="dark passthrough" />
                        <figcaption class="pt-3 text-nota/6 italic">The same panel over a dark environment; the glass darkens and cools, so the surface needs more separation from the background to keep content readable.</figcaption>
                    </figure>
                </div>
            </div>
            <div class="what-i-learned">
                <h2 class="text-caput font-medium text-opus-illumina">What I learned</h2>
                <p>Being a part of this capstone project offered me a unique opportunity to work at the intersection of design, spatial computing, and emerging technologies. While I primarily worked on research and design considerations, there are several takeaways that I carry forward from the experience:</p>
                <ul class="list-decimal px-5 font-semibold">
                    <li>Leaning on fundamental design principles: <span class="font-normal">Emerging technology often meant the answers weren't readily available. We relied on fundamental principles of human-centered design and research to make decisions.</span></li>
                    <li>Flexibility under changing conditions: <span class="font-normal">Shifting project requirements affected our work directly, and the team had to pivot.</span></li>
                    <li>Design decisions are in constant flux: <span class="font-normal">What reads well in a specific environment can disappear over a bright window, so I learned to test materials in context rather than trusting the design tool's preview.</span></li>
                    <li>Collaboration happens across teams: <span class="font-normal">Constant dialogue was instrumental. Teams working on similar concepts gave valuable insight to one another, and what didn't work for one team could be invaluable to another.</span></li>
                </ul>
            </div>
            <div class="conclusion">
                <h2 class="text-caput font-medium text-opus-illumina">Conclusion</h2>
                <p>This was a very fulfilling experience. As someone who enjoys problems without concrete or easily identifiable solutions, this project reinforced the importance of leaning on others, staying curious, and collaborating throughout the research and design process. Working with emerging technology also changed how I thought about research, and how it becomes less about validating what already works and more about understanding where existing fundamentals support new frameworks.</p>
            </div>
   
            <MoreProjects />
        </div>
    </div>
</section>