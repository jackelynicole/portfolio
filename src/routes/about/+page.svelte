<script lang="ts">
  import aboutHero from '#lib/assets/branding/about-hero.webp';
  import lilyLight from '#lib/assets/branding/lilyOfTheValley-Light.svg';
  import lilyDark from '#lib/assets/branding/lilyOfTheValley-Dark.svg';
  import jackelyn from '#lib/assets/jnt.svg'
  import PageHeader from '../../lib/components/PageHeader.svelte';
</script>

<svelte:head>
  <title>About - Jackelyn Toral</title>
  <meta name="description" content="About Jackelyn Toral: a research-driven product designer in Detroit." />
</svelte:head>

<section class="about">
  <PageHeader section="About" />

  <img
    class="fixed inset-0 -z-10 h-dvh w-full object-cover"
    src={aboutHero}
    alt=""
  />

  <div class="p-5 grid gap-5 text-lg/5">
    <div class="p-5 bg-tela border-[0.8px] border-linea">
      <div class="flow-root pt-3">
        <img
          class="float-right mb-5 ml-5 h-55 w-auto border-[0.8px] border-linea max-[888px]:hidden"
          src={jackelyn}
          alt="Portrait of Jackelyn Toral"
        />
        <picture class="float-left items-end mb-5 mr-5">
          <source srcset={lilyLight} media="(prefers-color-scheme: dark)" />
          <img
            class="block h-22 w-auto max-[888px]:h-20"
            src={lilyDark}
            alt="Lily of the valley icon"
          />
        </picture>
        <div class="space-y-3">
          <p class="font-medium italic text-3xl text-opus-illumina max-[777px]:text-3xl">Jackelyn is a research-driven product designer based in Detroit, MI.</p>
          <p class="text-justify">My path to design has always been evident. At an early age, I'd always been keen on form meeting function, finding myself admiring editorial design in addition to being an avid stationery collector (even learning hand-lettering and calligraphy as a result of my interest in fountain pens). During college, I was able to participate in case study competitions through one of my supply chain courses. Through these I found how data can drive decisions through the narrative that they reveal.</p>
          <p class="text-justify">From there my interest in narrative storytelling converged with that more innate design aptitude. This is where my foundational qualitative and quantitative research skills obtained from financial analysis and business were able to find a new purpose in fueling design decisions. The blank Figma screen no longer felt daunting; instead it felt like a challenge that is waiting to reveal itself. </p>
          <p class="text-justify">Outside of design, you can typically find me making some ultra-niche Spotify playlists, experimenting on some new cooking recipe, outlining a screenplay based on some absurd dream of mine. Blame it on my Gemini Venus placement, but I'm a very curious person and love learning about new things. <span class="italic text-opus-illumina">Oh! will read astrology natal charts upon request.</span></p>
          <p class="text-justify">Want to connect? You can reach out to me directly at <a class="italic hover:underline text-apex-sanguis" href="mailto:toral.jackelyn@gmail.com">toral.jackelyn@gmail.com</a>, <a class="italic hover:underline text-apex-sanguis" href="https://github.com/jackelynicole">GitHub</a>, or <a class="italic hover:underline text-apex-sanguis" href="https://www.linkedin.com/in/jackelyntoral/">LinkedIn</a>.</p>
        </div>
      </div>
    </div>
    <div class="p-5 justify-between bg-tela border-[0.8px] border-linea">
      <p class="text-2xl font-medium italic text-opus-illumina">My Work Approach</p>
      <p>My design principles can be best derived from the following:</p>
      <div class="pt-5 grid grid-cols-3 gap-5 text-justify max-[888px]:grid-cols-1">
        <p class="p-5 border-[0.8px] bg-charta border-linea">
          <span class="material-symbols-outlined text-opus-illumina">flare</span>
          <span class="grid grid-cols-1">
            <span class="text-lg font-medium text-opus-illumina">Purpose</span>
            <span>We must first have a clear understanding of what it is that we want to achieve from any endeavor.</span>
          </span>
        </p>
        <p class="p-5 border-[0.8px] bg-charta border-linea">
          <span class="material-symbols-outlined text-opus-illumina">note_stack</span>
          <span class="grid grid-cols-1">
            <span class="text-lg font-medium text-opus-illumina">Proponents</span>
            <span>Then we gather sufficient data and information that steers us in a precise direction.</span>
          </span>
        </p>
        <p class="p-5 border-[0.8px] bg-charta border-linea">
          <span class="material-symbols-outlined text-opus-illumina">rocket_launch</span>
          <span class="grid grid-cols-1">
            <span class="text-lg font-medium text-opus-illumina">Propulsion</span>
            <span>In order to launch projects, we must first ensure that the work done can propel us towards our new direction.</span>
          </span>
        </p>
      </div>
    </div>
    <div class="grid gap-5 p-5 bg-tela border-[0.8px] border-linea">
      <div class="experience">
        <div class="grid grid-cols-3 gap-5">
            <p class="text-2xl font-medium italic text-opus-illumina border-r-[0.8px] border-linea">Experience</p>
            <div class="grid col-span-2 grid-rows-2 gap-2 max-[777px]:grid max-[777px]:grid-cols-1">
              <div class="flex flex-col">
                <p class="font-medium text-opus-illumina">Freelance Product Designer @ <span class="font-normal text-opus italic">Ars Sans Ego</span></p>
                <p class="italic">May 2024 - Present</p>
              </div>
              <div class="flex flex-col">
                <p class="font-medium text-opus-illumina">UX/UI Design Apprenticeship @ <span class="font-normal text-opus italic">Apple Developer Academy | Michigan State University</span></p>
                <p class="italic">August 2024 - June 2025</p>
              </div>
            </div>
        </div>
      </div>
      <div class="education">
        <div class="grid grid-cols-3 gap-5">
            <p class="text-2xl font-medium italic text-opus-illumina border-r-[0.8px] border-linea">Education</p>
            <div class="grid col-span-2 grid-rows-2 gap-2 max-[777px]:grid max-[777px]:grid-cols-1">
              <div class="flex flex-col">
                <p class="font-medium text-opus-illumina">Full Stack JavaScript Certificate @ <span class="font-normal italic text-opus">Grand Circus</span></p>
                <p class="italic">October 2024 - May 2025</p>
              </div>
              <div class="flex flex-col">
                <p class="font-medium text-opus-illumina">Bachelor of Science in Business Administration, <span class="font-normal text-opus italic">Wayne State University</span></p>
                <p class="italic">August 2019 - May 2023</p>
              </div>
            </div>
        </div>
      </div>
    </div>

    <div class="tools">
      <div class="p-5 bg-tela border-[0.8px] border-linea">
        <div class="grid grid-cols-3 gap-5">
          <p class="text-2xl font-medium italic text-opus-illumina border-r-[0.8px] border-linea">Skills</p>
          <div class="col-span-2 flex flex-col gap-3">
            <div>
                <p class="font-medium text-opus-illumina">Tools</p>
                <p class="italic">Figma, Sketch, Adobe Creative Suite, Keynote, Microsoft Office, Webflow, HTML/CSS/JS, TypeScript, Swift, React, SvelteKit, Claude Code, Storybook, Tailwind CSS, Vercel</p>
            </div>
            <div>
                <p class="font-medium text-opus-illumina">Specialties</p>
                <p class="italic">UX/UI Design, Web Design, Digital Strategy, Creative Direction, Visual/Narrative Storytelling, Financial Modeling, Forecasting</p>
            </div>
            <div>
                <p class="font-medium text-opus-illumina">Languages</p>
                <p class="italic">English and Spanish</p>
            </div> 
          </div>
        </div>
      </div>
    </div>
  </div>
</section>


