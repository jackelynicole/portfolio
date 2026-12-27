<script lang="ts">
    import cravefree from '#lib/assets/hero-images/cravefree.webp';
    import cStatOne from '#lib/assets/cravefree/c-stat-1.webp'
    import cStatTwo from '#lib/assets/cravefree/c-stat-2.webp'
    import cWWW from '#lib/assets/cravefree/c-www.webp'
    import anti from '#lib/assets/cravefree/antiQuestions.webp'
    import insight from '#lib/assets/cravefree/insights.webp'
    import avery from '#lib/assets/cravefree/avery.png'
    import emi from '#lib/assets/cravefree/emi.png'
    import empathy from '#lib/assets/cravefree/empathy-map.webp'
    import c81 from '#lib/assets/cravefree/c8-1.webp'
    import c82 from '#lib/assets/cravefree/c8-2.webp'
    import itOne from '#lib/assets/cravefree/iteration1.webp'
    import itTwo from '#lib/assets/cravefree/iteration2.webp'
    import cStyle from '#lib/assets/cravefree/c-styleguide.webp'
    import lightDark from '#lib/assets/cravefree/lightDark.webp'
    import dynaType from '#lib/assets/cravefree/dynaType.webp'
    import widget from '#lib/assets/cravefree/widget.webp'
    import mantras from '#lib/assets/cravefree/mantras.webp'
    import hifi from '#lib/assets/cravefree/c-hifi.webp'
    import MoreProjects from '#lib/components/MoreProjects.svelte'
    import PageHeader from '../../../lib/components/PageHeader.svelte';
</script>

<svelte:head>
  <title>Cravefree - Jackelyn Toral</title>
  <meta name="description" content="Case study on Cravefree, created during the Apple Developer Academy." />
</svelte:head>

<section class="cravefree">
    <PageHeader section="Cravefree" />
    <div class="p-5 pt-10 text-xl">
        <div class="grid gap-10 px-50 max-[1200px]:px-30 max-[888px]:px-5">
            <div class="overview">
                <h1 class="heading text-5xl font-normal tracking-tight text-opus-illumina">Cravefree</h1>
                <p class="subheading text-2xl italic font-light lining-nums">Built Cravefree as our solution to an 8-week iOS Development TestFlight Challenge at the Apple Developer Academy. I served as one of the designers on a team of five (one project manager, two designers, and two developers) to tackle a real-world problem at the intersection of community and technology.</p>
                <dl class="grid grid-cols-4 gap-4 py-10 text-lg max-[1200px]:grid-cols-2 max-[777px]:grid-cols-1">
                    <div>
                        <dt class="font-semibold text-opus-illumina">Role</dt>
                        <dd>UX/UI Designer</dd>
                    </div>
                    <div>
                        <dt class="font-semibold text-opus-illumina">Timeline</dt>
                        <dd>January - February 2024</dd>
                    </div>
                    <div>
                        <dt class="font-semibold text-opus-illumina">Tools</dt>
                        <dd>Keynote, Miro, Sketch, Swift</dd>
                    </div>
                    <div>
                        <dt class="font-semibold text-opus-illumina">Team</dt>
                        <dd>Maritza Price, Kasia Rivers, Rachel Russell, Adriana Silva</dd>
                    </div>
                </dl>
                <img class="block w-full h-auto border-[0.8px] border-linea" src={cravefree} loading="lazy" alt="Cravefree" />
            </div>
                    
            <div class="problem">
                <h2 class="text-3xl text-opus-illumina">Problem</h2>
                <div class="grid gap-5">
                    <p>Communities give individuals a sense of belonging, but what happens when those same communities pull you into harmful activities? Take nicotine for one, it provides people with the shared ritual that often takes place in those quiet moments while being out with friends. But what happens when those social habits creep into your daytime shopping list, or follow you into your lecture discussion, and ultimately become that number one priority? Before you know it, a social bid for connection has now irrevocably ingrained itself as a full fledged addiction that places a heavy toll on your psyche.</p>
                    <p>Nicotine addiction among Gen Z has been further exacerbated by the newfound convenience that nicotine delivery devices provide. In the era of non-combustible smokeless nicotine products, nicotine pouches and vapes provide a compact and discreet product that can be pulled out in a multitude of settings. Which in turn has led to the youth being further exposed to fostering the wiring of addiction in their nicotine receptors.</p>
                    <p>Most nicotine users want to abstain from using nicotine, but the path to abstaining from nicotine use is a very daunting endeavor. They're aware of the cognitive dissonance that comes with partaking in nicotine use, and they feel pressured by the feeling of the impending tick of the clock. </p>
                    <div class="grid grid-cols-2 items-start gap-5 text-base">
                        <img class="p-2 block w-full h-auto border-[0.8px] border-linea bg-lux-50" src={cStatOne} loading="lazy" alt="Stat: 1 in 5 Americans ages 18 to 29 use vape products" />
                        <img class="p-4 block w-full h-auto border-[0.8px] border-linea bg-lux-50" src={cStatTwo} loading="lazy" alt="Stat: Data chart relaying nicotine quit attempts, ages 18-29 69.7% made quit attempt and only 9.9% were successful, ages 25-44 59.8% made quit attempt and only 8.9% were successful" />
                    </div>
                </div>
            </div>

            <div class="solution">
                <h2 class="text-3xl text-opus-illumina">Solution</h2>
                <div>
                    <p>Cravefree is a harm reduction tool for nicotine users to curb their cravings. Instead of serving as a traditional quitting tracker that counts the days without nicotine use, Cravefree functions more like a fidget that users can click on to distract themselves whenever they feel the urge to use nicotine creeping in.</p>
                    <div class="py-5">
                        <p class="text-2xl text-opus-illumina">Key features:</p>
                        <ul class="list-disc px-5">
                            <li>Haptic counter button</li>
                            <li>Selection of anti-mantras: nice, neutral, mean</li>
                            <li>Light and dark mode</li>
                            <li>Dynamic Type</li>
                            <li>Interactive widget</li>
                        </ul>
                    </div>
                    <p>Abstaining from nicotine isn't an easy journey, often taking multiple quit attempts before successfully quitting, but each attempt brings people closer to leaving a community that is harming them.</p>
                </div>
            </div>

            <div class="background">
                <h2 class="text-3xl text-opus-illumina">Background</h2>
                <p class="pb-5">Our core objective was to help a member of our community, thus we began with narrowing down our current understanding of communities. We also explored how aid could be different depending on the community. This first round of research was aimed at allowing us to deeply explore all facets of community in addition to exploring what help would look like in such cases.</p>
                <img
                    class="block h-auto w-full border-[0.8px] border-linea bg-lux-50"
                    src={cWWW}
                    loading="lazy"
                    alt="Community questions for cravefree"
                />
                <p class="py-5">While looking into some of the communities we as a group belong to, we had a roadblock which prompted us to delve into the concept of anti-questions and examine the more subversive nature of communities. We questioned whether such communities could work against the interests of the individuals within these communities and explored how we could help them.</p>
                <img
                    class="block h-auto w-full border-[0.8px] border-linea bg-lux-50"
                    src={anti}
                    loading="lazy" 
                    alt="Community anti-questions for cravefree"
                />
            </div>

            <div class="research">
                <h3 class="text-2xl text-opus-illumina">Back to the drawing board, who do we want to help?</h3>
                <p>Before we settled on a specific direction, we wanted to have a better understanding of what people felt about the idea of communities. What we had found was pretty linear to what we had expected to find, but some insights caught our attention:</p>
                <ul class="list-disc px-5 pb-5">
                    <li>People want to leave bad communities</li>
                    <li>The idea of community can be exploited to keep people isolated </li>
                    <li>Individuals are likely to join/participate in their communities during times of crisis</li>
                    <li>Adults among ages 18-29 rank friends and family as their top three sources of meaning</li>
                </ul>
                <img
                    class="block h-auto w-full border-[0.8px] border-linea bg-lux-50"
                    src={insight}
                    loading="lazy" 
                    alt="insights chart for cravefree"
                />
            </div>

            <div class="challenge-statement">
                <h2 class="text-3xl text-opus-illumina">Challenge Statement</h2>
                <p class="pb-5">Our divergence into the lenses that which a community could be observed through led us into wanting to help individuals that want to move away from certain environments. Leaving a community can be hard, but coupled with the forged identities that we build from these connections can make the transition much harder.</p>
                <div class="py-7 px-5 text-center bg-linear-to-l from-[#A99BED] to-[#8AD8B0] border-[0.8px] border-linea">
                    <p class="text-nox-650 font-jost font-light text-sm uppercase ">Challenge Statement:</p> 
                    <p class="text-4xl italic text-nox-650">How can we better support community members on their journey of transitioning from harmful groups/connections?</p>
                </div>
                <p class="pt-5">We chose to focus on nicotine because we've personally seen how it has shaped the lives of those close to us. Paired with the information we had collected, we also knew that the communities had the ability to help individuals develop new habits, thus we had found our way forward.</p>
            </div>    

            <div class="user-personas">
                <h2 class="text-3xl text-opus-illumina">User Personas</h2>
                <p class="pb-5">With nicotine as our focus, we wanted to have a more robust understanding of who we were catering towards. Quitting is hard to sustain, most individuals only do so after multiple attempts. To better understand their differing needs, we spoke with these individuals to empathize and understand what they need to support them.</p>
                <div class="grid grid-cols-2 gap-5 max-[777px]:grid-cols-1">
                    <div class="grid gap-4 py-7 px-5 text-lg/5 bg-charta border-[0.8px] border-linea">
                        <img class="w-30 h-30 rounded-full mx-auto border-[0.8px] border-linea" src={avery} loading="lazy" alt="portrait of avery, user persona 1" />
                        <div>
                            <p class="text-2xl font-medium"><span class="text-opus-illumina">Avery Corado</span><span class="px-1 text-base font-light">(she/her)</span></p> 
                            <p class="font-light">23 years old; Ferndale, MI</p> 
                        </div>
                        <div>
                            <p class="font-medium"><span class="text-opus-illumina">Occupation:</span><span class="px-1 font-light">Retail Associate</span></p> 
                            <p class="font-medium"><span class="text-opus-illumina">Interests:</span><span class="px-1 font-light">Ceramics, Thrifting, Solidcore</span></p> 
                        </div>
                        <p class="font-medium"><span class="text-opus-illumina">Wants/Needs:</span><span class="px-1 font-light">Wants something that will keep her mind off nicotine long enough to not slip a pouch, but also less screen time.</span></p> 
                        <p class="font-medium"><span class="text-opus-illumina">Frustrations:</span><span class="px-1 font-light">This isn't her first quit attempt, but the last one was overwhelming. She doesn't want to journal about her feelings; she's already anxious.</span></p> 
                        <p class="font-light text-center italic">“I moved to the city recently and meeting people is hard,  I feel like nicotine only has me on this like cycle of anxiety and socializing scaries.”</p>
                    </div>
                    <div class="grid gap-4 py-7 px-5 text-lg/5 bg-charta border-[0.8px] border-linea">
                        <img class="w-30 h-30 rounded-full mx-auto border-[0.8px] border-linea" src={emi} loading="lazy" alt="portrait of emi, user persona 3" />
                        <div>
                            <p class="text-2xl font-medium"><span class="text-opus-illumina">Emi Bennett</span><span class="px-1 text-base font-light">(she/they)</span></p> 
                            <p class="font-light">27 years old; Detroit, MI</p> 
                        </div>
                        <div>
                            <p class="font-medium"><span class="text-opus-illumina">Occupation:</span><span class="px-1 font-light">Line Cook</span></p> 
                            <p class="font-medium"><span class="text-opus-illumina">Interests:</span><span class="px-1 font-light">Running, Vermicomposting, Bouldering</span></p> 
                        </div>
                        <p class="font-medium"><span class="text-opus-illumina">Wants/Needs:</span><span class="px-1 font-light">I'd like a few words of affirmation, quitting is hard as it is, but some cutting remarks wouldn't hurt either. </span></p> 
                        <p class="font-medium"><span class="text-opus-illumina">Frustrations:</span><span class="px-1 font-light">I don't need another sobriety app, a fidget or something to keep my hands busy would be great.</span></p> 
                        <p class="font-light text-center italic">“Honestly most of my friends smoke, it's not like that crazy to pull out a pack, but I recently have caught myself needing them more.”</p>
                    </div>
                </div>
            </div>

            <div class="empathy-map">
                <h2 class="text-3xl text-opus-illumina">Empathy Map</h2>
                <p>We created this empathy map based on the multiple contradictions that they faced. The main points of contention centered around:</p>
                <ul class="list-disc py-5 px-5">
                    <li>They both enjoyed/resented their dependence on nicotine</li>
                    <li>Everyone around them seems to accept nicotine use as the norm</li>
                    <li>They feel like they have full autonomy on their nicotine habits</li>
                    <li>No one seems to reach a consensus on whether or not nicotine affects their health</li>
                </ul>
                <p class="pb-5">Designing for that contradiction rather than around it helped shape almost every decision after this.</p>
                <img
                    class="block h-auto w-full border-[0.8px] border-linea bg-lux-50"
                    src={empathy}
                    loading="lazy"
                    alt="empathy map for cravefree"
                />
            </div>

            <div class="design-iterations">
                <div>
                    <p class="text-3xl text-opus-illumina">Designing towards simplicity</p>
                    <p>From building our initial sketches, we naturally progressed toward a guiding principle that would shape the next phase of our design process. However, we faced a critical realization during this process: how can we design a product that enhances the user experience through its user interface?</p>
                    <h3 class="pt-5 text-2xl text-opus-illumina">Crazy Eights</h3>
                    <p class="pb-5">Our initial ideation phase for the app began with Crazy Eights, which led to the preliminary design of a user-centric dashboard, envisioned as the heart of our app, where users could easily navigate and access their trackers, have fidget buttons within the app, and we sketched out initial ideas for interactive widgets. These initial sketches laid the groundwork for our design process, embodying our early visions and setting the stage for the work that followed.</p>
                    <div class="grid grid-cols-2 items-start gap-5 text-base">
                        <img class="block w-full h-auto border-[0.8px] border-linea bg-lux-50" src={c81} loading="lazy" alt="crazy eight slide one" />
                        <img class="block w-full h-auto border-[0.8px] border-linea bg-lux-50" src={c82} loading="lazy" alt="crazy eight slide two" />
                    </div>
                </div>
                <h3 class="pt-5 text-2xl text-opus-illumina">Mid-fidelity Prototypes</h3>
                <p class="pb-5">One of the core strategies we adopted was the deliberate reduction of content. This decision was driven by the necessity to eliminate unnecessary complexity and distractions, ensuring that users could focus on what truly matters: tracking cravings. By distilling our content to its most essential elements, we aimed to create a more streamlined and efficient user journey, reflecting our commitment to delivering a product that is both effective and enjoyable to use.</p>
                <div class="grid grid-cols-2 gap-5 place-content-start max-[888px]:grid-cols-1">
                    <div class="grid content-start gap-2">
                        <img class="border-[0.8px] border-linea" src={itOne} loading="lazy" alt="iteration one for Cravefree." />
                        <div class="pt-2 text-lg/5">
                            <p class="font-medium text-xl text-opus-illumina">Iteration One</p>
                            <p>We started by transforming our research into a mid-fidelity prototype. Some of the features include sobriety and cravings tracking by identifying the emotions or triggers that provoke them and utilizing a 'plus' button for users to log their cravings. We incorporated fidget buttons equipped with haptic feedback, designed to offer tactile engagement and support during moments of temptation.</p>
                        </div>
                    </div>
                    <div class="grid content-start gap-2">
                        <img class="border-[0.8px] border-linea" src={itTwo} loading="lazy" alt="iteration two for Cravefree." />
                        <div class="pt-2 text-lg/5">
                            <p class="font-medium text-xl text-opus-illumina">Iteration Two</p>
                            <p>After receiving feedback, we found that tracking cravings bursts was more valuable in tandem with the haptic feedback. We took these insights and reduced the noise to focus on one aspect: tracking the frequency of cravings. We iterated the cravings counter button and made a more prominent button to log cravings. Additionally, users advised us to focus solely on enhancing the app's counter functionality, encapsulated by the principle: "Less is more."</p>
                        </div>
                    </div>
                </div>
            </div>
            
            <div class="styleguide">
                <h2 class="text-3xl text-opus-illumina">Style Guide</h2>
                <p class="pb-5">Cravefree's visual language is built to feel calm in a moment that isn't by deliberately avoiding loud visual noise. </p>
                <img class="p-4 block w-full h-auto border-[0.8px] border-linea bg-lux-50" src={cStyle} loading="lazy" alt="Cravefree" />
            </div>

            <div class="app-development">
                <h2 class="text-3xl text-opus-illumina">App Development</h2>
                <p class="pb-5">Here are some of the decisions implemented during our development process. These adjustments were backed by insights gained from user testing to better align with our users' preferences and choices.</p>
                <div class="grid grid-cols-2 gap-5 place-content-start max-[888px]:grid-cols-1">
                    <div class="grid content-start">
                        <img class="border-[0.8px] border-linea" src={lightDark} loading="lazy" alt="light and dark mode" />
                        <div class="pt-2 text-lg/5">
                            <p class="font-medium text-xl text-opus-illumina">Light and dark mode</p>
                            <p>Offering light and dark modes caters to user preferences for visual comfort and accessibility in varying lighting conditions.</p>
                        </div>
                    </div>
                    <div class="grid content-start">
                        <img class="border-[0.8px] border-linea" src={dynaType} loading="lazy" alt="dynamic text type" />
                        <div class="pt-2 text-lg/5">
                            <p class="font-medium text-xl text-opus-illumina">Dynamic Type</p>
                            <p>Dynamic Type adapts text size, enhancing readability and inclusivity for users with diverse visual needs and preferences.</p>
                        </div>
                    </div>
                    <div class="grid content-start">
                        <img class="border-[0.8px] border-linea" src={widget} loading="lazy" alt="lock and homescreen with widgets" />
                        <div class="pt-2 text-lg/5">
                            <p class="font-medium text-xl text-opus-illumina">Widgets</p>
                            <p>Makes accessing the application to keep track of the counter much simpler for users on the go.</p>
                        </div>
                    </div>
                    <div class="grid content-start">
                        <img class="border-[0.8px] border-linea" src={mantras} loading="lazy" alt="mantras" />
                        <div class="pt-2 text-lg/5">
                            <p class="font-medium text-xl text-opus-illumina">Anti-Mantras</p>
                            <p>Selection tool so that users can select the level of encouragement or severity for the mantras.</p>
                        </div>
                    </div>
                </div>
            </div>

            <div class="hifi">
                <h2 class="pb-2 text-3xl text-opus-illumina">High-Fidelity Wireframes</h2>
                <img class="p-4 block w-full h-auto border-[0.8px] border-linea bg-lux-50" src={hifi} loading="lazy" alt="Cravefree hifi" />
            </div>

            <div class="conclusion">
                <h2 class="text-3xl text-opus-illumina">Conclusion</h2>
                <p class="pb-5">Building Cravefree was an exhilarating task, and aiming for a real TestFlight release forced us to confront the full complexity of designing for a specific human need, not just a hypothetical one.</p>
                <p>The most rewarding part was the chance to build something for our own community. This project taught us the importance of stepping back from our personal attachment to the product, enabling us to focus on crafting a solution truly dedicated to enhancing user well-being.</p>
            </div>

            <MoreProjects />
        </div>
    </div>
</section>
