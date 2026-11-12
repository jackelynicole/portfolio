<script lang="ts">
  import lilyLight from '../assets/branding/lilyOfTheValley-Light.svg';
  import lilyDark from '../assets/branding/lilyOfTheValley-Dark.svg';
  import { projects } from '../data/projects';
  import { nav } from '../nav.svelte';

  const links = [
    { href: '/', label: 'Home' },
    { href: '/work', label: 'Work' },
    { href: '/about', label: 'About' },
  ];

  let workOpen = $state(false);

  $effect(() => {
    const mq = window.matchMedia('(min-width: 640px) and (min-height: 560px)');
    const sync = () => { if (!mq.matches) nav.collapsed = false; };
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  });
</script>

<nav
  class="navbar relative z-10 flex flex-col overflow-hidden border-b-[0.8px] border-b-[light-dark(#3c352a,#908f8a)] bg-[#d9d9d9] sidebar:sticky sidebar:top-0 sidebar:h-dvh sidebar:border-r-[0.8px] sidebar:border-b-0 sidebar:border-r-[light-dark(#3c352a,#908f8a)] dark:bg-[#282723]"
>
  <button
    type="button"
    class={[
      'absolute top-4 z-10 hidden transition-all duration-300 sidebar:block text-[#6A6864] dark:text-[#8C8373]',
      nav.collapsed ? 'left-1/2 -translate-x-1/2' : 'right-5',
    ]}
    aria-label={nav.collapsed ? 'Expand navigation' : 'Collapse navigation'}
    aria-expanded={!nav.collapsed}
    onclick={() => (nav.collapsed = !nav.collapsed)}
  >
    <span class="material-symbols-outlined hover:text-[#3c352a] hover:dark:text-[#cfcabd]" aria-hidden="true">dock_to_right</span>
  </button>

  <div
    class={['transition-opacity duration-200', nav.collapsed && 'pointer-events-none opacity-0']}
    inert={nav.collapsed}
  >
    <header class="p-5 whitespace-nowrap sidebar:pr-14">
      <a class="heading-link font-semibold text-[#3c352a] uppercase hover:underline dark:text-[#cfcabd]" href="/">
        Jackelyn Toral
      </a>
      <div class="nav-bio">
        <p>Product Designer &amp; Brand Strategist</p>
        <p>Detroit, MI</p>
      </div>
    </header>

    <div class="nav-menu-link flex flex-col whitespace-nowrap">
      {#each links as link (link.href)}
        {#if link.href === '/work'}
          <a class="nav-item block  px-5 py-5 sidebar:hidden max-[555px]:py-4" href={link.href}>{link.label}</a>
          <div class="hidden w-full sidebar:block">
            <button
              type="button"
              class="nav-item flex w-full items-center justify-between  px-5 py-5 text-left hover:italic"
              aria-expanded={workOpen}
              aria-controls="work-menu"
              onclick={() => (workOpen = !workOpen)}
            >
              <span>{link.label}</span>
                <span
                  class="material-symbols-outlined transition-transform duration-300 text-[#6A6864] dark:text-[#8C8373] hover:text-[#cfcabd] hover:dark:text-[#3c352a]"
                  class:rotate-90={workOpen}
                  aria-hidden="true"
                >keyboard_arrow_right</span>
            </button>

            <div
              id="work-menu"
              class="grid transition-[grid-template-rows] duration-300"
              class:grid-rows-[0fr]={!workOpen}
              class:grid-rows-[1fr]={workOpen}
              inert={!workOpen}
            >
              <ol class="max-h-[max(10rem,calc(100dvh-26rem))] min-h-0 overflow-y-auto lining-nums">
                <li class="border-b-[0.8px] border-b-[light-dark(#3c352a,#908f8a)]">
                  <a class="nav-item grid grid-cols-[2rem_1fr] gap-x-2 px-5 py-3 border-t-[0.8px] hover:italic" href="/work">
                    <span class="font-light opacity-80">(0)</span>
                    <span>Archive</span>
                  </a>
                </li>
                {#each projects as project, i (project.slug)}
                  <li class="border-b-[0.8px] border-b-[light-dark(#3c352a,#908f8a)]">
                    <a class="nav-item grid grid-cols-[2rem_1fr] gap-x-2 px-5 py-3 hover:italic" href={`/work/${project.slug}`}>
                      <span class="font-light opacity-80">({i + 1})</span>
                      <span>
                        {project.name}
                        <span class="block text-sm font-light opacity-80">{project.label}</span>
                      </span>
                      
                    </a>
                  </li>
                {/each}
              </ol>
            </div>
          </div>
        {:else}
          <a class="nav-item block border-y-[0.8px] px-5 py-5 max-[555px]:py-4 hover:italic" href={link.href}>{link.label}</a>
        {/if}
      {/each}
    </div>

    <a class="nav-item block border-b-[0.8px] px-5 py-5 max-[555px]:py-4 hover:italic" href="mailto:toral.jackelyn@gmail.com">Contact</a>
  </div>

  <picture>
    <source srcset={lilyLight} media="(prefers-color-scheme: dark)" />
    <img
      class={[
        'lily-of-the-valley-svg absolute top-5 right-5 h-10 transition-all duration-300',
        'sidebar:top-auto sidebar:right-auto sidebar:bottom-5',
        nav.collapsed ? 'sidebar:left-1/2 sidebar:-translate-x-1/2' : 'sidebar:left-5',
      ]}
      src={lilyDark}
      alt=""
    />
  </picture>
</nav>

<style>
  .nav-item { color: light-dark(#3c352a, #cfcabd); }
  .nav-item:hover,
  .nav-item:focus-visible {
    color: light-dark(#cfcabd, #3c352a);
    background-color: light-dark(#282723, #d8cdb9);
  }
</style>