<script lang="ts">
  import lilyLight from '../assets/branding/lilyOfTheValley-Light.svg';
  import lilyDark from '../assets/branding/lilyOfTheValley-Dark.svg';
  import { projects } from '../data/projects';
  import { nav } from '../nav.svelte';

  const links = [
    { href: '/', label: 'Home' },
    { href: '/work', label: 'Work' },
    { href: '/playground', label: 'Playground' },
    { href: '/about', label: 'About' },
    { href: 'mailto:toral.jackelyn@gmail.com', label: 'Contact' },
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
  class="navbar relative z-10 flex flex-col overflow-hidden bg-pagina sidebar:sticky sidebar:top-0 sidebar:h-dvh sidebar:border-r-[0.8px] sidebar:border-b-0 sidebar:border-r-linea"
>
  <button
    type="button"
    class={[
      'absolute top-4 z-10 hidden transition-all duration-300 sidebar:block text-umbra',
      nav.collapsed ? 'left-1/2 -translate-x-1/2' : 'right-5',
    ]}
    aria-label={nav.collapsed ? 'Expand navigation' : 'Collapse navigation'}
    aria-expanded={!nav.collapsed}
    onclick={() => (nav.collapsed = !nav.collapsed)}
  >
    <span class="material-symbols-outlined hover:text-opus-illumina" aria-hidden="true">dock_to_right</span>
  </button>

  <div
    class={['transition-opacity duration-200', nav.collapsed && 'pointer-events-none opacity-0']}
    inert={nav.collapsed}
  >
    <header class="p-5 whitespace-nowrap sidebar:pr-14">
      <a class="heading-link font-semibold text-opus-illumina uppercase hover:underline" href="/">
        Jackelyn Toral
      </a>
      <div class="nav-bio">
        <p>Product Designer &amp; UX Researcher</p>
        <p>Detroit, MI</p>
      </div>
    </header>

    <div class="nav-menu-link flex flex-col whitespace-nowrap">
      {#each links as link (link.href)}
        {#if link.href === '/work'}
          <a class="nav-item block  px-5 py-5 sidebar:hidden max-[555px]:py-4 max-[555px]:border-b-[0.8px] max-[555px]:border-linea" href={link.href}>{link.label}</a>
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
                  class="material-symbols-outlined transition-transform duration-300 text-umbra hover:text-mutare-opus"
                  class:rotate-90={workOpen}
                  aria-hidden="true"
                >keyboard_arrow_right</span>
            </button>

            <div
              id="work-menu"
              class="grid transition-[grid-template-rows] duration-300 border-b-[0.8px] border-linea"
              class:grid-rows-[0fr]={!workOpen}
              class:grid-rows-[1fr]={workOpen}
              inert={!workOpen}
            >
              <ol class="max-h-[max(10rem,calc(100dvh-26rem))] min-h-0 overflow-y-auto lining-nums">
                <li class="border-t-[0.8px] border-t-linea">
                  <a class="nav-item grid grid-cols-[2rem_1fr] gap-x-2 px-5 py-3 hover:italic" href="/work">
                    <span class="font-light opacity-80">(0)</span>
                    <span>Archive</span>
                  </a>
                </li>
                <div class="not-last:border-b-[0.8px] border-linea">
                  {#each projects as project, i (project.slug)}
                    <li class="border-t-[0.8px] border-t-linea">
                      <a class="nav-item grid grid-cols-[2rem_1fr] gap-x-2 px-5 py-3 hover:italic" href={`/work/${project.slug}`}>
                        <span class="font-light opacity-80">({i + 1})</span>
                        <span>
                          {project.name}
                          <span class="block text-sm font-light opacity-80">{project.label}</span>
                        </span>
                      </a>
                    </li>
                  {/each}
                </div>
              </ol>
            </div>
          </div>
        {:else}
          <a class="nav-item block first-of-type:border-t-[0.8px] border-b-[0.8px] border-b-linea px-5 py-5 max-[555px]:py-4 hover:italic" href={link.href}>{link.label}</a>
        {/if}
      {/each}
    </div>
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
  .nav-item { color: var(--color-opus-illumina); }
  .nav-item:hover,
  .nav-item:focus-visible {
    color: var(--color-mutare-opus);
    background-color: var(--color-mutare);
  }
</style>