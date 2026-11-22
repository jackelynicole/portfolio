<script lang="ts">
  import aboutHero from '#lib/assets/branding/aboutHero.svg';
  import jackelyn from '#lib/assets/jnt.svg'
  import PageHeader from '../../lib/components/PageHeader.svelte';
  // import OracleField from '#lib/components/OracleField.svelte';
  // import OracleOverlay from '#lib/components/OracleOverlay.svelte';

  // let overlayOpen = $state(false);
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

  <div class="p-5 grid gap-5">
    <div class="flex justify-between gap-5 px-5 pt-5 pb-5 bg-[#e9e8e5dd] dark:bg-[#3e3a36dd] border-[0.8px] border-[light-dark(#3c352a,#908f8a)]">
      <div class="grid grid-rows-1">
        <div>
          <p class="text-3xl text-[#3c352a] dark:text-[#cfcabd]">About</p>
          <div class="grid gap-3">
            <p class="">In retrospect, my path to design has been very evident at its earliest inception. At an early age, I've always been keen on form meeting function, finding myself admiring editorial design in addition to being an avid stationery collector (even learning hand-letter calligraphy as a result of my interest in fountain pens).</p>
            <p>During college, I was able to participate in case study competitions through one of my supply chain courses. Through these I found how data can drive decisions through the narrative that they reveal. Not only that, but I thoroughly enjoyed making the slide materials that we would be presenting to the panels. </p>
            <p>At the Apple Developer Academy is where my vested interest in narrative storytelling converged with that more innate design aptitude. This is where my foundational qualitative and quantitative research skills obtained from financial analysis and business were able to find a new purpose in fueling design decisions. The blank Figma screen no longer felt daunting, instead it felt like a challenge that was awaiting to reveal itself. </p>
          </div>
        </div>

        <div class="pt-5">
          <p><a class="hover:underline hover:italic" href="https://www.linkedin.com/in/jackelyntoral/">LinkedIn</a></p>
          <p><a class="hover:underline hover:italic" href="https://github.com/jackelynicole">GitHub</a></p>
          <p><a class="hover:underline hover:italic" href="mailto:toral.jackelyn@gmail.com">Email</a></p>
          <p class="italic">Resume available on request</p>
        </div>        
      </div>
      
      <enhanced:img
        class="block h-70 w-auto border-[0.8px] border-[light-dark(#3c352a,#908f8a)] max-[888px]:h-40"
        src={jackelyn}
        alt=""
      />
    </div>

    <div class="p-5 justify-between bg-[#e9e8e5dd] dark:bg-[#3e3a36dd] border-[0.8px] border-[light-dark(#3c352a,#908f8a)]">
      <!-- <div class="border-b-[0.8px] border-[light-dark(#3c352a,#908f8a)]">
      </div> -->
      <p class="text-2xl font-medium text-[#3c352a] dark:text-[#cfcabd]">My Personal Approach to Design</p>
      <p>At a macro-level, my design principles can be best derived from the following:</p>
      <div class="grid gap-2">
        <p class="nav-item grid grid-cols-[2rem_1fr] gap-x-2 hover:italic">
          <span class="text-lg font-medium text-[#3c352a] dark:text-[#cfcabd]">01</span>
          <span class="grid grid-cols-1">
            <span class="text-lg font-medium text-[#3c352a] dark:text-[#cfcabd]">Purpose</span>
            <span>We must first have a clear understanding of what it is that we want to achieve from any endeavor.</span>
          </span>
        </p>
        <p class="nav-item grid grid-cols-[2rem_1fr] gap-x-2 hover:italic">
          <span class="text-lg font-medium text-[#3c352a] dark:text-[#cfcabd]">02</span>
          <span class="grid grid-cols-1">
            <span class="text-lg font-medium text-[#3c352a] dark:text-[#cfcabd]">Proponents</span>
            <span>Gathering of sufficient data and information that steers us in a precise direction.</span>
          </span>
        </p>
        <p class="nav-item grid grid-cols-[2rem_1fr] gap-x-2 hover:italic">
          <span class="text-lg font-medium text-[#3c352a] dark:text-[#cfcabd]">03</span>
          <span class="grid grid-cols-1">
            <span class="text-lg font-medium text-[#3c352a] dark:text-[#cfcabd]">Propulsion</span>
            <span>This is the execution of the projects, primarily supported by the work done prior, path forward is well defined.</span>
          </span>
        </p>
      </div>
    </div>

    <div class="p-5 justify-between bg-[#e9e8e5dd] dark:bg-[#3e3a36dd] border-[0.8px] border-[light-dark(#3c352a,#908f8a)]">
      <div class="border-b-[0.8px] border-[light-dark(#3c352a,#908f8a)]">
        <p class="text-2xl font-medium text-[#3c352a] dark:text-[#cfcabd]">Experience</p>
      </div>

      <div class="flex justify-between">
        <p class="font-medium">Freelance Product Designer @ <span class="font-normal italic">Ars Sans Ego</span></p>
        <p class="italic">May 2024 - Present</p>
      </div>

      <div class="pt-1 flex justify-between">
        <p class="font-medium">Technical Design Apprenticeship @ <span class="font-normal italic">Apple Developer Academy | Michigan State University</span></p>
        <p class="italic">August 2024 - June 2025</p>
      </div>
    
      <div class="pt-5 border-b-[0.8px] border-[light-dark(#3c352a,#908f8a)]">
          <p class="text-2xl font-medium text-[#3c352a] dark:text-[#cfcabd]">Education</p>
      </div>

      <div class="flex justify-between">
        <p class="font-medium">Full Stack JavaScript Certificate @ <span class="font-normal italic">Grand Circus</span></p>
        <p class="italic">October 2024 - May 2025</p>
      </div>

      <div class="pt-1 flex justify-between">
        <p class="font-medium">Bachelor of Science in Business Administration, <span class="font-normal italic">Wayne State University</span></p>
        <p class="italic">August 2019 - May 2023</p>
      </div>
      <p class="font-light ">Majors in Finance & Global Supply Chain Management, Minor in Latino/a Studies</p>
    </div>

    <!-- <div class="p-5 h-50 relative flex items-center justify-between overflow-hidden border-[0.8px] text-[#4d0b2b] dark:text-[#cfcabd] border-[light-dark(#3c352a,#908f8a)] bg-[#e0afc6dd] dark:bg-[#4d0b2bdd]">
      <OracleField />
      <p class="relative text-2xl font-normal italic">Is a question plauging your mind?</p>
      <button
        type="button"
        class="relative bg-[#4d0b2b] px-5 py-2 text-[#cfcabd] dark:bg-[#cfcabd] dark:text-[#3c352a]"
        onclick={() => (overlayOpen = true)}
      >
        Ask the oracles!
      </button>
      <OracleOverlay bind:open={overlayOpen} />
    </div> -->
  </div>
</section>


