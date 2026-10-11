<script lang="ts">
  import lilyLight from '../assets/branding/lilyOfTheValley-Light.svg';
  import lilyDark from '../assets/branding/lilyOfTheValley-Dark.svg';

  const links = [
    { href: '/', label: 'Home' },
    { href: '/work', label: 'Work' },
    { href: '/about', label: 'About' },
  ];
</script>

<nav class="navbar relative flex sm:sticky sm:top-0 sm:h-dvh top-0 p-5 h-dvh flex-col bg-[#d9d9d9] dark:bg-[#282723] border-r-[0.8px] border-r-[light-dark(#3c352a,#908f8a)]">
  <div class="headline font-semibold uppercase text-[#3c352a] dark:text-[#cfcabd]">
    <a class="heading-link" href="/">Jackelyn Toral</a>
  </div>

  <div class="nav-bio">
    <p>UX/UI Design Research and Concept Strategist</p>
    <p class="location italic">Detroit, MI</p>
  </div>

  <div class="nav-menu-link pt-5 flex flex-col">
    {#each links as link (link.href)}
      <a class="nav-link" href={link.href}>{link.label}</a>
    {/each}
  </div>

  <div class="email-menu-link pt-5">
    <a class="email-link" href="mailto:toral.jackelyn@gmail.com">Contact</a>
  </div>

  <a
    href="https://arssansego.com"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Arssansego"
  >
    <picture>
      <source srcset={lilyLight} media="(prefers-color-scheme: dark)" />
      <img class="lily-of-the-valley-svg absolute bottom-5" src={lilyDark} alt="" />
    </picture>
  </a>
</nav>

<style>
  .heading-link:hover,
  .heading-link:focus-visible,
  .nav-link:hover,
  .nav-link:focus-visible,
  .email-link:hover,
  .email-link:focus-visible {
    text-decoration: underline;
    text-underline-offset: 2px;
  }

  .lily-of-the-valley-svg {
    height: 45px;
  }

  @media (max-width: 700px) {
    .navbar {
      z-index: 1;
      height: auto;
      border-right: none;
      border-bottom: 0.8px solid;
    }

    .lily-of-the-valley-svg {
      top: auto;
      right: 20px;
      left: auto;
      bottom: 20px;
    }
  }
</style>