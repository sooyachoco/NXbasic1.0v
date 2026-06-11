import { addons } from '@storybook/manager-api';
import { nexonTheme } from './theme';

addons.setConfig({
  theme: nexonTheme,
  sidebar: {
    showRoots: true,
  },
});
