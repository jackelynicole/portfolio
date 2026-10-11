<script module>
  import { defineMeta } from '@storybook/addon-svelte-csf';
  import Masthead from './Masthead.svelte';

  const { Story } = defineMeta({
    component: Masthead,
    title: 'Masthead',
    tags: ['autodocs'],
    parameters: {
      layout: 'fullscreen',
      viewport: {
        options: {
          desktop: { name: 'Desktop', styles: { width: '1280px', height: '900px' } },
          mobile: { name: 'Mobile', styles: { width: '390px', height: '844px' } },
        },
      },
    },
  });
</script>

<Story name="Desktop" globals={{ viewport: { value: 'desktop', isRotated: false } }} />

<Story name="Mobile" globals={{ viewport: { value: 'mobile', isRotated: false } }} />

<Story
  name="With weather"
  args={{
    weather: {
      today: { summary: 'rainy conditions', high: 65, low: 58, gusts: 16 },
      tomorrow: { summary: 'clouds and sun', high: 78, low: 57 },
    },
  }}
  globals={{ viewport: { value: 'desktop', isRotated: false } }}
/>