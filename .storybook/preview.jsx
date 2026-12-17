import { definePreview } from '@storybook/nextjs-vite';
import addonA11y from '@storybook/addon-a11y';
import addonDocs from '@storybook/addon-docs';

import '../stories/button.css';
import '../stories/input.css';
import '../stories/movie-card.css';

const preview = definePreview({
  addons: [addonA11y(), addonDocs()],

  globalTypes: {
    theme: {
      description: 'Global theme for components',
      toolbar: {
        title: 'Theme',
        icon: 'circlehollow',
        items: [
          { value: 'light', title: 'Light' },
          { value: 'dark', title: 'Dark' },
        ],
        dynamicTitle: true,
      },
    },
  },

  initialGlobals: {
    theme: 'light',
  },

  decorators: [
    (Story, context) => {
      const theme = context.globals.theme;

      return (
        <div
          style={{
            minHeight: '100vh',
            padding: '30px',
            backgroundColor: theme === 'dark' ? '#111827' : '#f8fafc',
            color: theme === 'dark' ? '#ffffff' : '#111827',
            transition: 'all 0.3s ease',
          }}
        >
          <Story />
        </div>
      );
    },
  ],

  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
});

export default preview;
