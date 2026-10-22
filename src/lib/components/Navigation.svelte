<script lang="ts">
  import lilyLight from '../assets/branding/lilyOfTheValley-Light.svg';
  import lilyDark from '../assets/branding/lilyOfTheValley-Dark.svg';
  import { projects } from '../data/projects';

  const links = [
    { href: '/', label: 'Home' },
    { href: '/work', label: 'Work' },
    { href: '/about', label: 'About' },
  ];

  let workOpen = $state(false);
</script>

<nav class="navbar relative flex sm:sticky sm:top-0 sm:h-dvh top-0 h-dvh flex-col bg-[#d9d9d9] dark:bg-[#282723] border-r-[0.8px] border-r-[light-dark(#3c352a,#908f8a)]">
  <header class="p-5">
    <div class="headline font-semibold uppercase text-[#3c352a] dark:text-[#cfcabd]">
      <a class="heading-link" href="/">Jackelyn Toral</a>
    </div>
    <div class="nav-bio">
      <p>UX/UI Designer and Brand Strategy</p>
      <p>Detroit, MI</p>
    </div>
  </header>
  
  <div class="nav-menu-link flex flex-col text-[#3c352a] dark:text-[#cfcabd]">
    {#each links as link (link.href)}
      {#if link.href === '/work'}
        <a class="nav-link sm:hidden px-5 py-5" href={link.href}>{link.label}</a>

        <div class="hidden w-full sm:block ">
        <button
          type="button"
          class="nav-link flex w-full items-center justify-between px-5 py-5 text-left"
          aria-expanded={workOpen}
          aria-controls="work-menu"
          onclick={() => (workOpen = !workOpen)}
        >
          <span>{link.label}</span>
          <svg
            class="h-3 w-3 transition-transform duration-300"
            class:rotate-90={workOpen}
            viewBox="0 0 8 12"
            fill="none"
            stroke="currentColor"
            stroke-width="1.2"
            aria-hidden="true"
          >
            <path d="M1.5 1 6.5 6 1.5 11" />
          </svg>
        </button>
        <div
          id="work-menu"
          class="grid transition-[grid-template-rows] duration-300"
          class:grid-rows-[0fr]={!workOpen}
          class:grid-rows-[1fr]={workOpen}
          inert={!workOpen}
        >
          <ol class="max-h-[calc(100dvh-26rem)] min-h-0 overflow-y-scroll scrollbar-thumb-[light-dark(#3c352a,#908f8a)] lining-nums">
            <li class="border-y-[0.8px] border-t-[0.8px] pt-1 border-y-[light-dark(#3c352a,#908f8a)] first:mt-1">
              <a class="border-t-[0.8px] nav-link grid grid-cols-[2rem_1fr] gap-x-2 px-5 py-3 text-[#3c352a] dark:text-[#cfcabd]" href="/work">
                <span class="">(0)</span>
                <span >Archive</span>
              </a>
            </li>
            {#each projects as project, i (project.slug)}
               <li class="border-b-[0.8px] border-y-[light-dark(#3c352a,#908f8a)] text-[#3c352a] dark:text-[#cfcabd] first:mt-1 last:mb-1">
                  <a
                    class="nav-link grid grid-cols-[2rem_1fr] gap-x-2 py-3 px-5" 
                    href={`/work/${project.slug}`}
                  >
                    <span>({i + 1})</span>
                    <span>
                      <span class="text-[#3c352a] dark:text-[#cfcabd]">{project.title} </span>
                      <span class="block text-sm font-light text-[#3c352a] dark:text-[#aba9a5]">{project.label}</span>
                    </span>
                  </a>
                </li>
            {/each}
          </ol>
        </div>
      </div>
        {:else}
          <a class="nav-link py-5 px-5 border-y-[0.8px]" href={link.href}>{link.label}</a>
        {/if}
    {/each}
  </div>

  <a
    class="email-link block border-b-[0.8px] px-5 py-5 text-[#3c352a] dark:text-[#cfcabd]"
    href="mailto:toral.jackelyn@gmail.com"
  >
    Contact
  </a>

  <a
    href="https://arssansego.com"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Arssansego"
  >
    <picture>
      <source srcset={lilyLight} media="(prefers-color-scheme: dark)" />
      <img class="lily-of-the-valley-svg absolute bottom-5 left-5" src={lilyDark} alt="" />
    </picture>
  </a>
</nav>

<style>
  /* .heading-link:hover,
  .heading-link:focus-visible,
  .nav-link:hover,
  .nav-link:focus-visible,
  .email-link:hover,
  .email-link:focus-visible {
    text-decoration: underline;
    text-underline-offset: 2px;
  } */

  .lily-of-the-valley-svg {
    height: 45px;
  }

  @media (max-width: 700px) {
    .navbar {
      position: relative;
      z-index: 1;
      height: auto;
      border-right: none;
      border-bottom: 0.8px solid;
    }

    .lily-of-the-valley-svg {
      top: 20px;
      right: 20px;
      left: auto;
      bottom: auto;
    }
  }
</style>