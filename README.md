<img src="src/lib/assets/branding/lily-of-the-valley.png" alt="Lily of the valley flower logo" width="44" height="44">

# Jackelyn Toral Portfolio

Personal portfolio for my UX/UI design research and product strategy work. Developed using Svelte.

<img src="static/home-page.svg" alt="Portfolio home page with newspaper-style masthead">
Live Site: https://jackelyntoral.com

## Frameworks

Technologies used to make portfolio.

```sh
# techstack
Svelte
TypeScript
Vercel
Vite
Storybook
Tailwind
GSAP
Open-Meteo
FRED 
FMP
TarotAPI
```

## Getting Started

To recreate this project with the same configuration:

```sh
# recreate this project
npx sv@1.1.1 create --template minimal --types ts --add prettier eslint vitest="usages:component" tailwindcss="plugins:typography,forms" enhanced-img sveltekit-adapter="adapter:vercel" mdsvex storybook --install npm portfolio
```

Once you've created a project and installed dependencies with `npm install` (or `pnpm install` or `yarn`), start a development server:

```sh
# or start the server (localhost:5173) and open the app in a new browser tab
npm run dev -- --open

# start storybook (port 6006)
npm run storybook
```

