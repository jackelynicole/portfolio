import { MediaQuery } from 'svelte/reactivity';

export const nav = $state({ collapsed: false });

export const wide = new MediaQuery('min-width: 777px');