import { create } from '@storybook/theming/create';

/** Nexon Basic Stylebook — Storybook 브랜딩 테마 */
export const nexonTheme = create({
  base: 'light',

  brandTitle: 'Nexon Basic 1.0',
  brandUrl: 'https://nxui.mgt.nexon.com/',
  brandTarget: '_blank',

  // Brand
  colorPrimary: '#0A74FF',
  colorSecondary: '#0A74FF',

  // UI
  appBg: '#F9FAFB',
  appContentBg: '#FFFFFF',
  appPreviewBg: '#FFFFFF',
  appBorderColor: '#E8EBF2',
  appBorderRadius: 10,

  // Typography
  fontBase: '"Noto Sans KR", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
  fontCode: 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace',

  // Text
  textColor: '#17191C',
  textInverseColor: '#FFFFFF',
  textMutedColor: '#747A86',

  // Toolbar
  barTextColor: '#747A86',
  barSelectedColor: '#0A74FF',
  barHoverColor: '#0A74FF',
  barBg: '#FFFFFF',

  // Form
  inputBg: '#FFFFFF',
  inputBorder: '#D2D6E0',
  inputTextColor: '#17191C',
  inputBorderRadius: 8,
});
