<script lang="ts">
    import hypnago from '#lib/assets/hero-images/hypnago.webp';
    import edisonFord from '#lib/assets/hypnago/edisonFord.webp';
    import create from '#lib/assets/hypnago/creative.webp';
    import mediums from '#lib/assets/hypnago/mediums.webp';
    import revised from '#lib/assets/hypnago/revisedGA.webp';
    import refined from '#lib/assets/hypnago/refined.webp';
    import daily from '#lib/assets/hypnago/dailyCreative.webp';
    import challenge from '#lib/assets/hypnago/challenge.webp';
    import kyle from '#lib/assets/hypnago/kyle.webp';
    import talia from '#lib/assets/hypnago/talia.webp';
    import empathy from '#lib/assets/hypnago/empathyMap.webp';
    import sleepData from '#lib/assets/hypnago/sleepData.webp';
    import sleepTest from '#lib/assets/hypnago/sleepTest.webp';
    import view from '#lib/assets/hypnago/viewNav.webp';
    import onboarding from '#lib/assets/hypnago/onboarding.webp';
    import fingerGradient from '#lib/assets/hypnago/finger-gradient.webp';
    import postSession from '#lib/assets/hypnago/post-session.webp';
    import journalView from '#lib/assets/hypnago/journal-view.webp';
    import PageHeader from '#lib/components/PageHeader.svelte';
    import MoreProjects from '#lib/components/MoreProjects.svelte'
	import { projects } from '#lib/data/projects.ts';

    const project = projects.find((p) => p.slug === 'hypnago')!;
</script>

<svelte:head>
  <title>Hypnago - Jackelyn Toral</title>
  <meta name="description" content="Case study on Hypnago, created during the Apple Developer Academy." />
</svelte:head>

<section class="hypnago">
    <PageHeader section="hypnago" />
    <div class="p-5 pt-10 text-xl">
        <div class="grid gap-10 px-50 max-[1200px]:px-30 max-[888px]:px-5 max-[555px]:px-0">
            <div class="overview">
                <h1 class="heading text-5xl font-normal tracking-tight text-opus-illumina">{project.title}</h1>
                <p class="pt-3 subheading text-2xl italic font-light lining-nums">{project.summary}</p>
                <dl class="grid grid-cols-4 gap-4 py-10 text-lg max-[1200px]:grid-cols-2 max-[777px]:grid-cols-1">
                    <div>
                        <dt class="font-semibold text-opus-illumina">Role</dt>
                        <dd>Project Manager, UX/UI Design</dd>
                    </div>
                    <div>
                        <dt class="font-semibold text-opus-illumina">Timeline</dt>
                        <dd>April - June 2024</dd>
                    </div>
                    <div>
                        <dt class="font-semibold text-opus-illumina">Tools</dt>
                        <dd>Miro, Sketch, Swift</dd>
                    </div>
                    <div>
                        <dt class="font-semibold text-opus-illumina">Team</dt>
                        <dd>Nathan Chuluda, John Daniel, Destiny Hines, Gabriel Push</dd>
                    </div>
                </dl>
                <figure class="pb-5 flex flex-col gap-2">
                    <img
                        class="block h-auto w-full border-[0.8px] border-linea bg-charta"
                        src={hypnago}
                        alt="hero for hypnago"
                    />
                    <figcaption class="flex flex-wrap gap-1 text-lg font-medium italic">Where will your mind take you? <a class="italic hover:underline" href="https://apple.co/4r0tIGh">Hypnago is available on the App Store.</a></figcaption>
                </figure>
                <a href="https://apps.apple.com/us/app/hypnago/id6502776172?itscg=30200&itsct=apps_box_badge&mttnsubad=6502776172" style="display: inline-block;">
                    <picture>
                        <source media="(prefers-color-scheme: dark)" srcset="https://toolbox.marketingtools.apple.com/api/v2/badges/download-on-the-app-store/white/en-us?releaseDate=1717459200" />
                        <img src="https://toolbox.marketingtools.apple.com/api/v2/badges/download-on-the-app-store/black/en-us?releaseDate=1717459200" alt="Download on the App Store" style="width: 175px; height: 60px; vertical-align: middle; object-fit: contain;" />
                    </picture>
                </a>
            </div>
            <div class="project-scope">
                <h2 class="text-3xl font-medium text-opus-illumina">Project Scope</h2>
                <p class="pb-5">Hypnago is an iOS app for adults who want to be more creative. It leverages hypnagogia, the drifting state between waking and sleep, as an unexpected source of ideas. A user rests their fingers on the screen and when their grip relaxes and their fingers lift, a short countdown begins. A gentle alarm then wakes them so they can capture what they were thinking before it fades.</p>
                <p class="pb-5">Thomas Edison and Salvador Dalí are reported to have used this drifting state to find ideas. Hypnago takes that old method and rebuilds it with modern technology so that anyone can try it without dropping a metal ball on the floor. We started with a shared interest in exploration and ended up at the transition between wakefulness and sleep.</p>
                <figure class="flex flex-col gap-2">
                    <img
                        class="block h-full w-auto border-[0.8px] border-linea dark:bg-nox-600"
                        src={edisonFord}
                        alt="Thomas Edison naps under a tree."
                    />
                    <figcaption class="flex flex-wrap gap-1 text-lg font-medium">President Warren G. Harding reading a newspaper while Thomas Edison naps under a tree, on a camping trip in Maryland. (July, 1921)</figcaption>
                </figure>    
            </div>
            <div class="problem">
                <h2 class="text-3xl font-medium text-opus-illumina">Problem</h2>
                <p class="pb-5">Most adults want to be more creative, but few know where to start. Our research kept bringing us back to the same things: fear of failure, creative blocks, too little time, and a phone full of distractions. Many people don't think that they're creative at all, even though everyone is capable of honing creativity.</p>
                <div class="py-10 px-5 text-center relative bg-linear-to-b from-[#FF93DD] to-[#ACEAFF] before:absolute before:inset-0 before:bg-linear-to-bl before:from-[#EEFF39]/40 before:to-transparent border-[0.8px] border-linea">
                    <div class="relative z-10">
                        <p class="text-4xl italic text-nox-650">"Only three in 10 people feel that they are living up to their creative potential"</p>
                        <p class="pt-2 text-nox-650 font-jost font-light text-sm uppercase ">- Adobe (2016)</p> 
                    </div>
                </div>
                <p class="pt-5">And this is further exacerbated by the mindset of the unmoored creative, who treats the notion of creativity as a finite resource that they're not privy too. This idea that their own creativity is out of reach is what we want to overturn. We want people to believe in and nurture their own inner creative.</p>
            </div>
            <div class="objective">
                <h2 class="text-3xl font-medium text-opus-illumina">Objective</h2>
                <p>The goal was to create a mobile app that makes creativity feel approachable and low-pressure; it should be able to fit into a person's existing routine instead of adding to it. Hypnago guides users through a series of sessions where they enter the hypnagogic state. Using finger-tracking technology, the app senses when users begin to fall asleep and release their grip, triggering an alarm that gently wakes them up. This process helps capture the fleeting images and thoughts from the users subconscious mind, which they can then record and develop into creative ideas.</p>
            </div>
            <div class="design-process">
                <div class="discovery">
                    <h2 class="text-3xl font-medium text-opus-illumina">Design Process</h2>
                    <p class="pb-5">For the final challenge of the third cohort at the Apple Developer Academy, teams were encouraged to take ownership of the CBL process. Challenge-Based Learning is an experiential learning framework that allows learners to go beyond traditional education and allows them to take part in creating real-world applications to address problems that arise in their communities. We were given full control of the helm, thus we need to find a convergence point from where to begin. </p>
                    <p class="pb-5">Our project began with the discovery phase, where we all listed out things that interested us and began to map out any common ideas. The commonality here ended up being exploration. We delved a bit further into explorations and landed on our essential question which was: How can we help people explore through creative mediums?</p>
                    <div class="pb-5 grid grid-cols-2 items-start gap-5 text-base">
                        <img class="p-3 block w-full h-auto border-[0.8px] border-linea bg-lux-50" src={create} loading="lazy" alt="essential question" />
                        <img class="p-3 block w-full h-auto border-[0.8px] border-linea bg-lux-50" src={mediums} loading="lazy" alt="initial ideas for creativity" />
                    </div>
                    <p class="pb-5">We then iterated through the questions to converge all of our ideas towards figuring out how to be more creative. From there, we chose our favorite questions and sorted them into a guided activity log that we would formulate our research on.</p>
                    <img class="p-3 block w-full h-auto border-[0.8px] border-linea bg-lux-50" src={revised} alt="guiding activity log" />
                    <p class="py-5">In our findings, we found that there was a lot of fear and uncertainty that stemmed from people getting in touch with their own inner creative and how to expand it. We took our research and began to further refine it and landed on wanting to spark individuals creativity through daily challenges.</p>
                    <img class="p-3 block w-full h-auto border-[0.8px] border-linea bg-lux-50" src={refined} alt="refined challenge" />
                </div>
                <div class="research">
                    <h2 class="pt-10 text-3xl font-medium text-opus-illumina">Research</h2>
                    <p class="pb-5">Our daily creative workout pointed us to Julia Cameron's The Artist's Way. The program was a strong fit for the fear we kept running into. Its Morning Pages ask for three longhand pages each morning, which takes about half an hour, and the full course runs twelve weeks. For people who already feel they have no time, that's a heavy commitment. Our objective was a practice that fits into someone's routine instead of adding to it, so we kept looking.</p>
                    <p class="pb-5">That brought us back to what it would mean in a person's day-to-day life, only this time we focused on how creativity could be expressed in different ways. If fear is such a big constraint on creativity, how do we slowly open people up to exploring their inner creative?</p>
                    <h3 class="text-2xl font-medium text-opus-illumina">On Hypnagogia</h3>
                    <p class="pb-5">We looked at the routines of other creatives and how visionaries used their finite time. That's where we stumbled on hypnagogia, the drifting state between wakefulness and sleep. Thomas Edison is the best-known example: the story has him dozing in a chair with a steel ball in each hand, so the ball hitting the floor woke him just as he started to drift off. Salvador Dalí reportedly used a similar method. One of our mentors would also use a variation of hypnagogia, only that his wake-up took the form of a cymbal crashing onto the floor of his dorm; an excellent method of waking everyone in the dorm hall too!</p>
                    <p class="pb-5">There's a moment just before sleep when the day's arguments stop making sense. A half-remembered face turns into a stranger's voice, a song you haven't heard in years plays under your thoughts, and a problem you've been stuck on starts to look like a different shape. You're still aware enough to notice it happening, but your inner editor, the part that judges every idea before it's fully formed, has started to nod off. Hypnago is built for that threshold; it doesn't ask you to switch your logic off. It asks you to loosen its grip for a few minutes, then grabs the ideas before they dissolve.</p>
                    <img class="p-3 block w-full h-auto border-[0.8px] border-linea bg-lux-50" src={daily} alt="guiding activities for creative daily workout" />
                    <p class="py-5">Once hypnagogia was on the table, we stopped collecting questions and started answering them. We mapped each open question on a chart, scoring how well it aligned with the challenge and with our topic of interest. Hypnagogia rose to the top, and the questions it raised became the first solutions we could actually test. That was the turning point: our research stopped asking what people needed and started proposing what we could build.</p>
                    <img class="p-3 block w-full h-auto border-[0.8px] border-linea bg-lux-50" src={challenge} alt="chart mapping out questions as they aligned with challenge or creativity" />
                </div>
                <div class="application">
                    <h3 class="pt-10 text-2xl font-medium text-opus-illumina">User Persona</h3>
                    <p class="pb-5">We built two personas to test whether it would fit real routines: Kyle Newman, a 32-year-old civil engineer who wants more creativity in his problem-solving but keeps defaulting to conventional approaches, and Talia Chanthara, a 21-year-old art history student who feels unmoored in her thesis work.</p>
                    <div class="pb-5 grid grid-cols-2 gap-5 max-[777px]:grid-cols-1">
                        <div class="grid gap-4 py-7 px-5 text-lg/5 bg-charta border-[0.8px] border-linea">
                            <img class="w-30 h-30 rounded-full mx-auto border-[0.8px] border-linea" src={kyle} loading="lazy" alt="portrait of kyle, user persona 1" />
                            <div>
                                <p class="text-2xl font-medium"><span class="text-opus-illumina">Kyle Newman</span><span class="px-1 text-base font-light">(he/him)</span></p> 
                                <p class="font-light">32 years old; Boston, MA</p> 
                            </div>
                            <div>
                                <p class="font-medium"><span class="text-opus-illumina">Occupation:</span><span class="px-1 font-light">Civil Engineer</span></p> 
                                <p class="font-medium"><span class="text-opus-illumina">Interests:</span><span class="px-1 font-light">Rowing, Cycling, Traveling</span></p> 
                            </div>
                            <p class="font-medium"><span class="text-opus-illumina">Wants/Needs:</span><span class="px-1 font-light">Wants to be more creative with his problem-solving at work.</span></p> 
                            <p class="font-medium"><span class="text-opus-illumina">Frustrations:</span><span class="px-1 font-light">Feels like he always defaults to some conventional approach to problems, otherwise is never coming up with ideas.</span></p> 
                            <p class="font-medium"><span class="text-opus-illumina">Goals:</span><span class="px-1 font-light">Become a first-time homeowner, compete in a triathlon, and get promoted to Product Manager.</span></p> 
                        </div>
                        <div class="grid gap-4 py-7 px-5 text-lg/5 bg-charta border-[0.8px] border-linea">
                            <img class="w-30 h-30 rounded-full mx-auto border-[0.8px] border-linea" src={talia} loading="lazy" alt="portrait of talia, user persona 2" />
                            <div>
                                <p class="text-2xl font-medium"><span class="text-opus-illumina">Talia Chanthara</span><span class="px-1 text-base font-light">(she/her)</span></p> 
                                <p class="font-light">21 years old; New York City, New York</p> 
                            </div>
                            <div>
                                <p class="font-medium"><span class="text-opus-illumina">Occupation:</span><span class="px-1 font-light">Art History @ Columbia </span></p> 
                                <p class="font-medium"><span class="text-opus-illumina">Interests:</span><span class="px-1 font-light">Going to art galleries & finding new places in the city.</span></p> 
                            </div>
                            <p class="font-medium"><span class="text-opus-illumina">Wants/Needs:</span><span class="px-1 font-light">Wants to make her own art and discover her specialty. </span></p> 
                            <p class="font-medium"><span class="text-opus-illumina">Frustrations:</span><span class="px-1 font-light">Constantly surrounded by art but doesn't feel like she has a spark for it, feels unmoored by progress for her thesis project.</span></p> 
                            <p class="font-medium"><span class="text-opus-illumina">Goals:</span><span class="px-1 font-light">Getting an apartment in DUMBO, internship at the archives department.</span></p> 
                        </div>
                    </div>
                    <h3 class="text-2xl font-medium text-opus-illumina">Empathy Map</h3>
                    <p class="pb-5">We then mapped what people think, hear, see, and say about creativity on an empathy map, which showed people describing blocks, burnout, and difficulty switching off from work.</p>
                    <img class="p-3 block w-full h-auto border-[0.8px] border-linea bg-lux-50" src={empathy} alt="hypnago empathy map" />
                </div>
            </div>
            <div class="development">
                <h2 class="text-3xl font-medium text-opus-illumina">Developing Hypnago</h2>
                <p class="pb-5">Our first test was to see whether HealthKit could give us the answer. Apple Watch records REM and other sleep stages, so it looked like the perfect signal for timing a wake-up before a stage we wanted. Our developers built a sample project to read that data overnight, and we ran it across several nights; we had multiple people helping us with testing the project, yet no one was able to fetch any data. This was partly because HealthKit wouldn't stream sleep data in real time whilst the user is asleep. The health data only populated once the users has turned off sleep mode on their device, and that sent us back to the drawing board.</p>
                <div class="pb-5 flex items-start gap-5 text-base">
                    <img class="block min-w-0 basis-0 grow-[0.773] h-auto border-[0.8px] border-linea bg-lux-50" src={sleepData} loading="lazy" alt="first page of apple sleep study" />
                    <img class="block min-w-0 basis-0 grow-[1.595] h-auto border-[0.8px] border-linea bg-lux-50" src={sleepTest} loading="lazy" alt="screenshot of test code" />
                </div>
                <h3 class="text-2xl font-medium text-opus-illumina">Pivots: and how to navigate them</h3>
                <p class="pb-5">If HealthKit doesn't release sleep data until the user wakes up, we needed to figure out another method for catching the moment before sleep. Many historical hypnagogia methods relied on users going to sleep and releasing the objects they were holding so we began to think about methods that would best simulate that effect. Using the accelerometer seemed like a good option since it could read movement as someone settled in but we quickly dismissed it due to the fact that it would not be able to run in the background if their device managed to turn off. Not to mention that we wouldn't want people dropping devices on their faces if they were to hold it above their heads.</p>
                <p class="pb-5">And thats when it dawned on us, this was much simpler than what we were making it out to be; users just needed to change the state before we would need to respond. If the user were to let go of the device slightly, we could begin the alarm then or at least before the device locks so that they could be woken up. </p>
                <img class="block w-full h-auto border-[0.8px] border-linea bg-lux-50" src={view} alt="hypnago view navigator showing two-finger view" />
            </div>   
            <div class="solution">
                <h2 class="text-3xl font-medium text-opus-illumina">Solution</h2>
                <p class="pb-5">Our challenge was to help individuals catch onto creative ideas at the moment they arise and before their internal static noise dulls them out. We kept the goal and changed the method; users rest their fingers on the screen as they settle in and when their grip relaxes, the countdown begins and a gentle alarm wakes them.</p>
                <p class="pb-5">Once awake, users write the idea down straight away. Each entry is saved to a journal with a weekly calendar, so users can look back at past sessions. The visual design supports the calm in-between mood with layered gradients and soft motion.</p>
                <div class="grid grid-cols-2 gap-5 place-content-start max-[888px]:grid-cols-1">
                    <div class="grid content-start">
                        <img class="block w-full h-auto border-[0.8px] border-linea" src={onboarding} loading="lazy" alt="onboarding for new session" />
                        <div class="pt-2 text-lg/5">
                            <p class="font-normal text-xl text-opus-illumina">Starting new hypnago session</p>
                            <p class="font-light">Users are prompted on what they hope to achieve from the current session. They have the option of selecting one to four fingers, all dependent on the users comfort.</p>
                        </div>
                    </div>
                    <div class="grid content-start">
                        <img class="block w-full h-auto border-[0.8px] border-linea" src={fingerGradient} loading="lazy" alt="the gradient from user having one finger on screen" />
                        <div class="pt-2 text-lg/5">
                            <p class="font-normal text-xl text-opus-illumina">During Session</p>
                            <p class="font-light">The session waits for the required fingers to start session and the counter tracks how many are placed. If session has started and one finger is removed, the countdown will begin to alert user.</p>
                        </div>
                    </div>
                    <div class="grid content-start">
                        <img class="block w-full h-auto border-[0.8px] border-linea" src={postSession} loading="lazy" alt="post session screen where users record ideas" />
                        <div class="pt-2 text-lg/5">
                            <p class="font-normal text-xl text-opus-illumina">Post Session</p>
                            <p class="font-light">Once the user has finished their session, this is where they can record their ideas that have come about whether it be a sentence they heard or a brief description of a flash of an image.</p>
                        </div>
                    </div>
                    <div class="grid content-start">
                        <img class="block w-full h-auto border-[0.8px] border-linea" src={journalView} loading="lazy" alt="home page view of total count of sessions and current date" />
                        <div class="pt-2 text-lg/5">
                            <p class="font-normal text-xl text-opus-illumina">Journal View</p>
                            <p class="font-light">Who doesn't love a streak? This is the main view for Hypnago where users can see the total number of sessions, in addition to the current date's sessions.</p>
                        </div>
                    </div>
                </div>
            </div>   
            <div class="reflection">
                <h2 class="text-3xl font-medium text-opus-illumina">Reflection</h2>
                <p class="pb-5">Hypnago let us focus on a specific group of creatives, people that were looking for unconventional methods to get around their creative blocks. Leading this challenge was daunting, but leaning on our research was what ultimately carried us from our discovery phase to the solution.</p>
                <div>
                    <p class="text-2xl text-opus-illumina">Future Improvements:</p>
                    <ul class="list-decimal px-5">
                        <li>PencilKit Integration: People have different relations to describing ideas and some people would like the option to be able to draw them out. </li>
                        <li>Revisiting HealthKit: We never gave up on HealthKit, we simply needed another way of accessing the information we needed, only realizing as an afterthought that we could query historical data. We'd like to build an algorithm that compares the typical path from drifting off to sleep with heart-rate patterns, and uses that to estimate when to wake a user.</li>
                        <li>Expanding Hypnago: We'd like for hypnago to be more than a place for hypnagogia, we'd like for it to be a hub for creativity.</li>
                    </ul>
                </div>
            </div>  

            <MoreProjects />
        </div>
    </div>
</section>
