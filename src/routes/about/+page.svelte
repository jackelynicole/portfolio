<script lang="ts">
  import aboutHero from '#lib/assets/branding/about-hero.png';
  import lilyLight from '#lib/assets/branding/lilyOfTheValley-Light.svg';
  import lilyDark from '#lib/assets/branding/lilyOfTheValley-Dark.svg';
  import jackelyn from '#lib/assets/jnt.svg'
  import PageHeader from '../../lib/components/PageHeader.svelte';
</script>

<svelte:head>
  <title>About - Jackelyn Toral</title>
  <meta name="description" content="About page for Jackelyn Toral Portfolio." />
</svelte:head>

<section class="about">
  <PageHeader section="About" />

  <enhanced:img
    class="fixed inset-0 -z-10 h-dvh w-full object-cover"
    src={aboutHero}
    alt=""
  />

  <div class="p-5 grid gap-5 text-lg/5">
    <div class="p-5 bg-[#e9e8e5ea] dark:bg-[#3e3a36ea] border-[0.8px] border-[light-dark(#3c352a,#908f8a)]">
      
      <div class="flow-root pt-3">
        <enhanced:img
          class="float-right mb-5 ml-5 h-60 w-auto border-[0.8px] border-[light-dark(#3c352a,#908f8a)] max-[888px]:h-40"
          src={jackelyn}
          alt=""
        />
        <picture class="float-left items-end mb-5 mr-5">
          <source srcset={lilyLight} media="(prefers-color-scheme: dark)" />
          <img
            class="block h-30 w-auto max-[888px]:h-40"
            src={lilyDark}
            alt=""
          />
        </picture>

        <div class="space-y-3 text-justify">
          <p class="font-medium italic text-3xl text-[#3c352a] dark:text-[#cfcabd] max-[777px]:text-3xl">Jackelyn Toral is a multidisciplinary designer based out of Detroit, MI.</p>
          <p>My path to design had always been evident. At an early age, I'd always been keen on form meeting function, finding myself admiring editorial design in addition to being an avid stationery collector (even learning hand-letter calligraphy as a result of my interest in fountain pens). During college, I was able to participate in case study competitions through one of my supply chain courses. Through these I found how data can drive decisions through the narrative that they reveal.</p>
          <p>From there my interest in narrative storytelling converged with that more innate design aptitude. This is where my foundational qualitative and quantitative research skills obtained from financial analysis and business were able to find a new purpose in fueling design decisions. The blank Figma screen no longer felt daunting, instead it felt like a challenge that was awaiting to reveal itself. </p>
          <p>Want to connect? You can reach out to me directly at <a class="italic hover:underline text-[#80194b] dark:text-[#e0afc6]" href="mailto:toral.jackelyn@gmail.com">toral.jackelyn@gmail.com</a>, <a class="italic hover:underline text-[#80194b] dark:text-[#e0afc6]" href="https://github.com/jackelynicole">GitHub</a>, or <a class="italic hover:underline text-[#80194b] dark:text-[#e0afc6]" href="https://www.linkedin.com/in/jackelyntoral/">LinkedIn</a>.</p>
        </div>
      </div>
      
      
    </div>

    <div class="p-5 justify-between bg-[#e9e8e5ea] dark:bg-[#3e3a36ea] border-[0.8px] border-[light-dark(#3c352a,#908f8a)]">
      <p class="text-2xl font-medium italic text-[#3c352a] dark:text-[#cfcabd]">My Work Approach</p>
      <p>My design principles can be best derived from the following:</p>
      <div class="pt-5 grid grid-cols-3 gap-5 text-justify max-[888px]:grid-cols-1">
        <p class="p-5 border-[0.8px] bg-[#e9e8e5] dark:bg-[#3e3a36] border-[light-dark(#3c352a,#908f8a)]">
          <span class="material-symbols-outlined text-[#3c352a] dark:text-[#cfcabd]">flare</span>
          <span class="grid grid-cols-1">
            <span class="text-lg font-medium text-[#3c352a] dark:text-[#cfcabd]">Purpose</span>
            <span>We must first have a clear understanding of what it is that we want to achieve from any endeavor.</span>
          </span>
        </p>
        <p class="p-5 border-[0.8px] bg-[#e9e8e5]  dark:bg-[#3e3a36] border-[light-dark(#3c352a,#908f8a)]">
          <span class="material-symbols-outlined text-[#3c352a] dark:text-[#cfcabd]">note_stack</span>
          <span class="grid grid-cols-1">
            <span class="text-lg font-medium text-[#3c352a] dark:text-[#cfcabd]">Proponents</span>
            <span>Gathering of sufficient data and information that steers us in a precise direction.</span>
          </span>
        </p>
        <p class="p-5 border-[0.8px] bg-[#e9e8e5]  dark:bg-[#3e3a36] border-[light-dark(#3c352a,#908f8a)]">
          <span class="material-symbols-outlined text-[#3c352a] dark:text-[#cfcabd]">rocket_launch</span>
          <span class="grid grid-cols-1">
            <span class="text-lg font-medium text-[#3c352a] dark:text-[#cfcabd]">Propulsion</span>
            <span>This is the execution of the projects, primarily supported by the work done prior, path forward is well defined.</span>
          </span>
        </p>
      </div>
    </div>

    <div class="p-5 justify-between bg-[#e9e8e5ea] dark:bg-[#3e3a36ea] border-[0.8px] border-[light-dark(#3c352a,#908f8a)]">
      <div class="experience">
        <div class="border-b-[0.8px] border-[light-dark(#3c352a,#908f8a)]">
          <p class="text-2xl font-medium italic text-[#3c352a] dark:text-[#cfcabd]">Experience</p>
        </div>

        <div class="pt-1 flex justify-between max-[777px]:grid max-[777px]:grid-cols-1">
          <p class="font-medium">Freelance Product Designer @ <span class="font-normal italic">Ars Sans Ego</span></p>
          <p class="italic">May 2024 - Present</p>
        </div>

        <div class="pt-1 flex justify-between max-[777px]:grid max-[777px]:grid-cols-1">
          <p class="font-medium">UX/UI Design Apprenticeship @ <span class="font-normal italic">Apple Developer Academy | Michigan State University</span></p>
          <p class="italic">August 2024 - June 2025</p>
        </div>
      </div>

      <div class="pt-5">
        <div class="border-b-[0.8px] border-[light-dark(#3c352a,#908f8a)]">
            <p class="text-2xl font-medium italic text-[#3c352a] dark:text-[#cfcabd]">Education</p>
        </div>
        
        <div class="pt-1 flex justify-between max-[777px]:grid max-[777px]:grid-cols-1">
          <p class="font-medium">Full Stack JavaScript Certificate @ <span class="font-normal italic">Grand Circus</span></p>
          <p class="italic">October 2024 - May 2025</p>
        </div>

        <div class="pt-1 flex justify-between max-[777px]:grid max-[777px]:grid-cols-1">
          <p class="font-medium">Bachelor of Science in Business Administration, <span class="font-normal italic">Wayne State University</span></p>
          <p class="italic">August 2019 - May 2023</p>
        </div>
      </div>

      <div class="pt-5">
        <div class="border-b-[0.8px] border-[light-dark(#3c352a,#908f8a)]">
          <p class="text-2xl font-medium italic text-[#3c352a] dark:text-[#cfcabd]">Skills</p>
        </div>
        <div class="flex flex-col gap-1">
          <div>
            <p class="font-medium text-[#3c352a] dark:text-[#cfcabd]">Tools</p>
            <p class="">Figma, Sketch, Adobe Creative Suite, Keynote, Microsoft Office, Webflow, HTML/CSS/JS, TypeScript, Swift, React, Vercel</p>
          </div>
          <div>
            <p class="font-medium pt-2 text-[#3c352a] dark:text-[#cfcabd]">Specialties</p>
            <p class="">UX/UI Design, Web Design, Digital Strategy, Creative Direction, Visual/Narrative Storytelling, Financial Modeling, Forecasting</p>
          </div>
          <div>
            <p class="font-medium pt-2 text-[#3c352a] dark:text-[#cfcabd]">Languages</p>
            <p class="">English and Spanish</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>


