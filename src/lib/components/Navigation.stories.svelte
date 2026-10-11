<script module>
  import { defineMeta } from '@storybook/addon-svelte-csf';
  import Navigation from './Navigation.svelte';

  const { Story } = defineMeta({
    component: Navigation,
    title: 'Navigation',
    tags: ['autodocs'],
    parameters: {
      layout: 'fullscreen',
      viewport: {
        options: {
          desktop: {
            name: 'Desktop',
            styles: { width: '1280px', height: '900px' },
          },
          mobile: {
            name: 'Mobile',
            styles: { width: '390px', height: '844px' },
          },
        },
      },
    },
  });
</script>

<Story
  name="Desktop"
  globals={{ viewport: { value: 'desktop', isRotated: false } }}
/>

<Story
  name="Mobile"
  globals={{ viewport: { value: 'mobile', isRotated: false } }}
/>