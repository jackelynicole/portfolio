<script lang="ts">
    import wayneMetro from '#lib/assets/hero-images/wayne-metro.webp'
    import wmInitial from '#lib/assets/wayne-metro/wm-initial.webp'
    import sc1 from '#lib/assets/wayne-metro/wm-sc-1.webp'
    import sc2 from '#lib/assets/wayne-metro/wm-sc-2.webp'
    import wmVp from '#lib/assets/wayne-metro/wm-vp.webp'
    import claudia from '#lib/assets/wayne-metro/claudia.webp'
    import sam from '#lib/assets/wayne-metro/sam.webp'
    import wmSWOT from '#lib/assets/wayne-metro/wm-swot.webp'
    import wmTask from '#lib/assets/wayne-metro/wm-task-flow.webp'
    import wmSG from '#lib/assets/wayne-metro/wm-sg.svg'
    import wmHome from '#lib/assets/wayne-metro/wm-home.webp'
    import wmMap from '#lib/assets/wayne-metro/wm-map.webp'
    import wmProfile from '#lib/assets/wayne-metro/wm-profile.webp'
    import wmTestimonial from '#lib/assets/wayne-metro/wm-testimonials.webp'
    import wmArticle from '#lib/assets/wayne-metro/wm-article.webp'
    import wmSaved from '#lib/assets/wayne-metro/wm-saved.webp'
    import MoreProjects from '#lib/components/MoreProjects.svelte'
    import PageHeader from '../../../lib/components/PageHeader.svelte';
</script>

<svelte:head>
  <title>Wayne Metropolitan - Jackelyn Toral</title>
  <meta name="description" content="Case study on Wayne Metropolitan Community Action Agency, created during the Apple Developer Academy." />
</svelte:head>

<section class="wayne-metro">
    <PageHeader section="Wayne Metropolitan" />
    <div class="p-5 pt-10 text-xl">
        <div class="grid gap-10 px-50 max-[1200px]:px-30 max-[888px]:px-20 max-[555px]:px-0">
            <div class="overview">
                <h1 class="heading text-5xl font-normal tracking-tight text-opus-illumina">Wayne Metropolitan</h1>
                <p class="subheading pt-3 text-2xl italic font-light">Recognizing the critical role of digital tools in providing aid to underserved communities, our design team at the Apple Developer Academy embarked on a conceptual redesign project to transform Wayne Metro's user interface and information architecture.</p>
                <dl class="py-7 grid grid-cols-4 gap-4 justify-between text-lg max-[1200px]:grid-cols-2 max-[777px]:grid-cols-1">
                    <div>
                        <dt class="font-semibold text-opus-illumina">Role</dt>
                        <dd>UX/UI Designer</dd>
                    </div>
                    <div>
                        <dt class="font-semibold text-opus-illumina">Timeline</dt>
                        <dd>October - November 2023</dd>
                    </div>
                    <div>
                        <dt class="font-semibold text-opus-illumina">Skills</dt>
                        <dd>User Research, Interaction Design, Information Architecture</dd>
                    </div>
                    <div>
                        <dt class="font-semibold text-opus-illumina">Team</dt>
                        <dd>Lizmary Fernandez, Kareem Khalife, Kirby, Dimitrius Williams</dd>
                    </div>
                </dl>
                <enhanced:img class="block w-full h-auto border-[0.8px] border-linea" src={wayneMetro} alt="Wayne Metro" />
            </div>
            
            <div class="introduction">
                <h2 class="text-3xl font-medium text-opus-illumina">Introduction</h2>
                <p class="pb-5">Wayne Metropolitan Community Action Agency is a nonprofit based out of Detroit, Michigan. It is committed to enhancing the livelihoods of its community by providing support and opportunities for individuals to reach their fullest potential.</p>
                <div class="py-7 px-5 text-center bg-charta border-[0.8px] border-linea">
                    <p class="font-jost font-light text-sm uppercase">Promise of Community Action</p> 
                    <p class="text-2xl italic pb-5 text-opus-illumina">Community Action changes people's lives, embodies the spirit of hope, improves communities, and makes America a better place to live. We care about the entire community, and we are dedicated to helping people help themselves and each other.</p>
                    <p class="font-jost font-light text-sm uppercase ">Mission</p> 
                    <p class="text-2xl italic pb-5 text-opus-illumina">In our pursuit to eliminate poverty, Wayne Metro empowers people and communities to be strong, healthy, and thriving.</p>
                    <p class="font-jost font-light text-sm uppercase ">Vision</p> 
                    <p class="text-2xl italic text-opus-illumina">We envision thriving communities where all people have hope and opportunities to realize their full potential.</p>
                </div>
                <p class="py-5">Detroit has attracted significant funding and redevelopment over the past two decades, but those investments have not fully changed the circumstances of many residents. A large number remain vulnerable to changes in their economic situation.</p>
                <div class="grid grid-cols-2 gap-5 text-2xl italic">
                    <div class="text-center py-7 px-5 bg-charta border-[0.8px] border-linea">
                        <p class="text-opus-illumina">344,282 of a total 1.7 million residents in Wayne County earn less than the poverty threshold.</p> 
                    </div>
                    <div class="text-center py-7 px-5 bg-charta border-[0.8px] border-linea">
                        <p class="text-opus-illumina">Wayne County is made up of 687,546 households, and 31% of those households meet the ALICE threshold.</p> 
                    </div>
                </div>
            </div>

            <div class="define-problem">
                <h2 class="text-3xl font-medium text-opus-illumina">Defining our Problem</h2>
                <p class="pb-5">There is a dire need for assistance in metro Detroit, and that's where the resources and funding from Wayne Metro come in. We believe that by enhancing the navigational experience on their mobile application, individuals who are already under tenuous circumstances are able to find and access the support they need.</p>
                <div class="py-7 px-5 text-center bg-charta border-[0.8px] border-linea">
                    <p class="font-jost font-light text-sm uppercase ">Our core need:</p> 
                    <p class="py-1 font-light text-xl">Given that access to resources can be time-sensitive, and any delay can have serious consequences…</p> 
                    <p class="text-4xl italic text-opus-illumina">How can we improve the navigational experience so that overwhelmed individuals are able to find the resources that they may need?</p>
                </div>
            </div>

            <div class="research">
                <h2 class="text-3xl font-medium text-opus-illumina">Research</h2>
                <div class="grid gap-5 pb-5">
                    <p>We first set out to better understand the current app experience. After mapping out the existing user flow and interactions, we found that the app caters to only one of Wayne Metro's many offerings.</p>
                    <p>The mobile application featured a long vertical scroll of the information: enrollment forms, other forms, resources, curriculum, locations, schedule, social, videos, and family toolkit. Most subpages either had harsh contrast, were desktop screens squeezed into a mobile view, or were just in-app links to a webpage.</p>
                </div>
                <figure class="flex flex-col gap-2">
                    <img
                        class="p-5 block h-auto w-full border-[0.8px] border-linea bg-lux-50"
                        src={wmInitial}
                        alt="Wayne Metro Initial App Outline"
                    />
                    <figcaption class="flex flex-wrap gap-1 text-lg font-medium">Our dissection of the existing Wayne Metro iOS app.</figcaption>
                </figure>
                <p class="py-5">On the other hand, users' experience of the nonprofit's websites was very different. The existing website for the nonprofit was a stark contrast to the existing mobile navigation, doing a great job at introducing users to the services and resources that were available to them. However once applications were sent, the website did little to help them stay connected to any progress with their application until they heard whether or not they were approved.</p>
                <div class="grid gap-5">
                    <div class="grid grid-cols-2 gap-5">
                        <figure class="flex flex-col gap-2">
                            <img
                            class="block h-auto w-full border-[0.8px] border-linea"
                            src={sc1}
                            alt="Wayne Metro Web Programs."
                            />
                            <figcaption class="flex flex-wrap gap-1 text-lg font-medium">Programs Webpage.</figcaption>
                        </figure>
                        <figure class="flex flex-col gap-2">
                            <img
                            class="block h-auto w-full border-[0.8px] border-linea"
                            src={sc2}
                            alt="Wayne Metro Lifeline Plan"
                            />
                            <figcaption class="flex flex-wrap gap-1 text-lg font-medium">Lifeline Plan.</figcaption>
                        </figure>
                    </div>
                </div>
            </div>

            <div class="identify-community-needs">
                <h2 class="text-3xl font-medium text-opus-illumina">Identifying Community Needs</h2>
                <p class="pb-5">In order to have a broader scope of understanding, we used <a class="italic text-apex-sanguis hover:underline" href="https://www.waynemetro.org/wp-content/uploads/N-2023-WM-Community-Needs-Assessment.pdf">Wayne Metro's 2023 Community Needs Assessment</a>, which captured the community's perceptions of their own needs.</p>
                <div class="grid gap-5">
                    <div class="grid grid-cols-4 gap-5 text-2xl">
                        <div class="flex justify-between flex-col p-5 bg-charta border-[0.8px] border-linea max-[1200px]:col-span-2">
                            <p class="pb-4 font-jost font-light text-sm uppercase">Survey Respondents</p> 
                            <p class=" italic text-5xl max-[1200px]:text-3xl text-opus-illumina ">2,850+</p> 
                        </div>
                        <div class="col-span-3 flex flex-col justify-between p-5 bg-charta border-[0.8px] border-linea">
                            <p class="pb-4 font-jost font-light text-sm uppercase">Primary reasons to reach out to Wayne Metro Call Center:</p> 
                            <div class="flex flex-wrap justify-between italic text-3xl text-opus-illumina max-[1200px]:text-xl">
                                <div class="">water</div>
                                <div class="">utilities</div>
                                <div class="">rent</div>
                                <div class="">property tax</div>
                                <div class="">home repair</div>
                                <div class="">income tax</div>
                            </div>
                        </div>
                    </div>
                    <div class="grid grid-cols-4 gap-5 text-2xl">
                        <div class="col-span-2 flex content-stretch flex-col p-5 bg-charta border-[0.8px] border-linea">
                            <p class="italic text-6xl/10 text-opus-illumina max-[1200px]:text-4xl">36%</p> 
                            <p class="pt-5 font-jost font-light text-sm uppercase">Water Assistance for Healthy Homes</p> 
                            <p class="text-2xl/5 max-[1200px]:text-lg/5">44,714 calls to the center related to water assistance.</p> 
                        </div>
                        <div class="col-span-2 content-between p-5 bg-charta border-[0.8px] border-linea">
                            <p class="italic text-6xl/10 text-opus-illumina max-[1200px]:text-4xl">$45,385,019</p> 
                            <p class="pt-5 font-jost font-light text-sm uppercase">FY23 Investment</p> 
                            <p class="text-2xl/5 max-[1200px]:text-lg/5">Investment for Empowerment and Integration Fund</p> 
                        </div>
                    </div>
                </div>
                <p class="py-5">These concerns informed the features and the overall app experience we designed. We used the Value Proposition Canvas to match user needs with the services Wayne Metro offers, which helped us decide what the app had to make easy to find.</p>
                <figure class="flex flex-col gap-2">
                    <img
                        class="p-5 block h-auto w-full border-[0.8px] border-linea bg-charta"
                        src={wmVp}
                        alt="Value Proposition Canvas"
                    />
                    <figcaption class="flex flex-wrap gap-1 text-lg font-medium">Value Proposition Canvas.</figcaption>
                </figure>
                <p class="py-5">We ran a SWOT analysis of the existing app to identify what it did well and where it failed users. This shaped our direction, especially which strengths from the website to carry over and which weaknesses to fix first.</p>
                <figure class="flex flex-col gap-2">
                    <img
                        class="p-5 block h-auto w-full border-[0.8px] border-linea bg-charta"
                        src={wmSWOT}
                        alt="Wayne Metro SWOT Analysis"
                    />
                    <figcaption class="flex flex-wrap gap-1 text-lg font-medium">Wayne Metro SWOT Analysis.</figcaption>
                </figure>
            </div>

            <div class="user-personas">
                <h2 class="text-3xl font-medium text-opus-illumina">User Personas</h2>
                <p class="pb-5">We met two individuals to understand how Wayne Metro's services had helped them, and what circumstances led them to seek help. For many, this came from abrupt changes in circumstances that would completely upend their lives. Both Claudia and Samuel knew what their needs were; what they needed was to be navigated towards the appropriate services. </p>
                <div class="grid grid-cols-2 gap-5 max-[777px]:grid-cols-1">
                    <div class="grid gap-4 py-7 px-5 text-lg/5 bg-charta border-[0.8px] border-linea">
                        <enhanced:img class="w-30 h-30 rounded-full mx-auto border-[0.8px] border-linea" src={claudia} alt="claudia" />
                        <div>
                            <p class="text-2xl font-medium"><span class="text-opus-illumina">Claudia Ramirez</span><span class="px-1 text-base font-light">(she/her)</span></p> 
                            <p class="font-light">57 years old; Detroit, Michigan</p> 
                        </div>
                        <div>
                            <p class="font-medium"><span class="text-opus-illumina">Occupation:</span><span class="px-1 font-light">Unemployed</span></p> 
                            <p class="font-medium"><span class="text-opus-illumina">Motivations:</span><span class="px-1 font-light">Finding a job, keeping home, family</span></p> 
                        </div>
                        <p class="font-medium"><span class="text-opus-illumina">Wants/Needs:</span><span class="px-1 font-light">Wants to be able to pay her bills on time and needs help fixing her plumbing.</span></p> 
                        <p class="font-medium"><span class="text-opus-illumina">Frustrations:</span><span class="px-1 font-light">Finding out if her household qualifies for assistance, not sure which Wayne Metro service would best suit her current water problem.</span></p> 
                        <p class="font-light text-center italic">“I had just been released from the hospital after receiving cancer treatments, and to find standing water in my home was overwhelming.”</p>
                    </div>
                    <div class="grid gap-4 py-7 px-5 text-lg/5 bg-charta border-[0.8px] border-linea">
                        <enhanced:img class="w-30 h-30 rounded-full mx-auto border-[0.8px] border-linea" src={sam} alt="sam" />
                        <div>
                            <p class="text-2xl font-medium"><span class="text-opus-illumina">Samuel Johnson</span><span class="px-1 text-base font-light">(he/him)</span></p> 
                            <p class="font-light">68 years old; Wyandotte, Michigan</p> 
                        </div>
                        <div>
                            <p class="font-medium"><span class="text-opus-illumina">Occupation:</span><span class="px-1 font-light">Groundskeeper, short-term disability</span></p> 
                            <p class="font-medium"><span class="text-opus-illumina">Motivations:</span><span class="px-1 font-light">Providing for family, self-reliance for future payments.</span></p> 
                        </div>
                        
                        <p class="font-medium"><span class="text-opus-illumina">Wants/Needs:</span><span class="px-1 font-light">Getting water back for his family, getting life back on track</span></p> 
                        <p class="font-medium"><span class="text-opus-illumina">Frustrations:</span><span class="px-1 font-light">Physical therapy and health condition isn't seeing improvements, financial obligations piling up.</span></p> 
                        <p class="font-light text-center italic">“My wife, children, and I were without water for three weeks. Every day was difficult, and there were evenings that our family was thankful just to have a roof over our heads.”</p>
                    </div>
                </div>
            </div>

            <div class="task-flows">
                <h2 class="text-3xl font-medium text-opus-illumina">Task Flows</h2>
                <p class="pb-5">From there, we mapped out task flows to visually represent the user's journey through the app, highlighting key actions and decision points. For this design, we chose to focus on the task of users finding, applying and submitting their application all within the mobile application. We focused here because it's where the research showed users were most stuck, and because it's the part the website couldn't support.</p>
                <figure class="flex flex-col gap-2">
                    <img
                        class="p-5 block h-auto w-full border-[0.8px] border-linea bg-charta"
                        src={wmTask}
                        alt="Submit application task flow"
                    />
                    <figcaption class="flex flex-wrap gap-1 text-lg font-medium">Mobile Submit Application Task Flow.</figcaption>
                </figure>
            </div>

            <div class="style-guide">
                <h2 class="text-3xl font-medium text-opus-illumina">Style Guide</h2>
                <p class="pb-5">We chose the following colors to show the hierarchy of decisions within the app. The chosen colors complement the typography selection, enhancing readability and creating a visually cohesive experience that guides the user's journey.</p>
                <figure class="flex flex-col gap-2">
                    <img
                        class="p-5 block h-auto w-full border-[0.8px] border-linea bg-lux-50"
                        src={wmSG}
                        alt="wm style guide"
                    />
                    <figcaption class="flex flex-wrap gap-1 text-lg font-medium">Style Guide.</figcaption>
                </figure>
            </div>

            <div class="screens">
                <h2 class="text-3xl font-medium text-opus-illumina">Screens</h2>
                <p class="pb-5">This layout strategy promotes intuitive navigation through a well-defined visual hierarchy, ensuring that users can effortlessly access and interact with the services and programs offered by the organization. We aim to facilitate a seamless user experience, enabling users to easily save information and communicate with the organization.</p>
                <div class="grid grid-cols-3 gap-5 place-content-start max-[888px]:grid-cols-2">
                    <div class="grid content-start gap-2">
                        <enhanced:img class="border-[0.8px] border-linea" src={wmHome} width="330" height="400" alt="Home tab" />
                        <div class="pt-2 text-lg/5">
                            <p class="font-medium text-xl text-opus-illumina">Home</p>
                            <p>The home screen opens with Wayne Metro's mission statement, followed by featured programs highlighting the most relevant services.</p>
                        </div>
                    </div>
                    <div class="grid content-start gap-2">
                        <enhanced:img class="border-[0.8px] border-linea" src={wmMap} width="330" height="400" alt="Map view" />
                        <div class="pt-2 text-lg/5">
                            <p class="font-medium text-xl text-opus-illumina">Map</p>
                            <p>The map tab shows Wayne Metro's locations and services in a geographic view with a bottom sheet showing location details.</p>
                        </div>
                    </div>
                    <div class="grid content-start gap-2">
                        <enhanced:img class="border-[0.8px] border-linea" src={wmProfile} width="330" height="400" alt="User Profile" />
                        <div class="pt-2 text-lg/5">
                            <p class="font-medium text-xl text-opus-illumina">Profile</p>
                            <p>The profile page brings together everything a user has in progress: their messages with Wayne Metro, any forms they have submitted or need to complete, and the option to start a new message.</p>
                        </div>
                    </div>
                    <div class="grid content-start gap-2">
                        <enhanced:img class="border-[0.8px] border-linea" src={wmTestimonial} width="330" height="400" alt="WM testimonial" />
                        <div class="pt-2 text-lg/5">
                            <p class="font-medium text-xl text-opus-illumina">Testimonials</p>
                            <p>The testimonials tab shows how specific programs have helped people in the community. Seeing real outcomes from neighbors in similar situations helps users decide whether a program is right for them.</p>
                        </div>
                    </div>
                    <div class="grid content-start gap-2">
                        <enhanced:img class="border-[0.8px] border-linea" src={wmArticle} width="330" height="400" alt="WM article" />
                        <div class="pt-2 text-lg/5">
                            <p class="font-medium text-xl text-opus-illumina">Articles</p>
                            <p>Selecting a testimonial opens an article screen with the full story. Each article is written to make the person's experience the focus, so readers can connect with the program's impact in their own words.</p>
                        </div>
                    </div>
                    <div class="grid content-start gap-2">
                        <enhanced:img class="border-[0.8px] border-linea" src={wmSaved} width="330" height="400" alt="Profile saved content" />
                        <div class="pt-2 text-lg/5">
                            <p class="font-medium text-xl text-opus-illumina">Saved Content</p>
                            <p>On the profile page, users can also see what they've saved, such as testimonials they want to revisit and upcoming events they plan to attend.</p>
                        </div>
                    </div>
                </div>
            </div>

            <MoreProjects />
        </div>
    </div>
</section>
