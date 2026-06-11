import type { Preview } from '@storybook/react';
import { nexonTheme } from './theme';
import '../src/styles/global.css';
import '../src/stories/docs.css';

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    docs: {
      theme: nexonTheme,
    },
    backgrounds: {
      default: 'surface',
      values: [
        { name: 'surface', value: '#FFFFFF' },
        { name: 'sub', value: '#F9FAFB' },
        { name: 'dark', value: '#17191C' },
      ],
    },
    options: {
      storySort: {
        order: ['Introduction', 'Foundation', ['Color', 'Typography', 'Icon'], 'Components'],
      },
    },
  },
};

export default preview;
