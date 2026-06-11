import React from 'react';

/**
 * Nexon Basic 1.0 — Icon registry
 * Figma FOUNDATION/Icon (Outlined / Filled) 기반.
 * outline: stroke 기반 (light/regular variant), solid: fill 기반 (solid variant).
 * 모든 path는 24x24 viewBox 기준, currentColor 상속.
 */

export interface IconDef {
  outline: React.ReactNode;
  solid?: React.ReactNode;
}

const dot = (cx: number, cy: number, r = 1.4) => (
  <circle cx={cx} cy={cy} r={r} fill="currentColor" stroke="none" />
);

export const icons = {
  search: { outline: (<><circle cx="11" cy="11" r="7" /><path d="m21 21-4.3-4.3" /></>) },
  home: { outline: (<><path d="M3 10.5 12 3l9 7.5" /><path d="M5 9.5V20h14V9.5" /></>) },
  menu: { outline: (<><path d="M4 6h16" /><path d="M4 12h16" /><path d="M4 18h16" /></>) },
  close: { outline: (<><path d="M6 6 18 18" /><path d="M18 6 6 18" /></>) },
  favorite: {
    outline: <path d="M12 20.5C4 15 2.5 11 2.5 8.2 2.5 5.8 4.4 4 6.8 4c1.7 0 3.3 1 4.2 2.5l1 .1C12.9 5 14.5 4 16.2 4c2.4 0 4.3 1.8 4.3 4.2 0 2.8-1.5 6.8-9.5 12.3z" />,
    solid: <path d="M12 20.5C4 15 2.5 11 2.5 8.2 2.5 5.8 4.4 4 6.8 4c1.7 0 3.3 1 4.2 2.5l1 .1C12.9 5 14.5 4 16.2 4c2.4 0 4.3 1.8 4.3 4.2 0 2.8-1.5 6.8-9.5 12.3z" fill="currentColor" stroke="none" />,
  },
  add: { outline: (<><path d="M12 5v14" /><path d="M5 12h14" /></>) },
  remove: { outline: <path d="M5 12h14" /> },
  'open-in-new': { outline: (<><path d="M14 4h6v6" /><path d="M20 4 11 13" /><path d="M18 14v5a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1h5" /></>) },
  logout: { outline: (<><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><path d="m16 17 5-5-5-5" /><path d="M21 12H9" /></>) },
  login: { outline: (<><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" /><path d="m10 17 5-5-5-5" /><path d="M15 12H3" /></>) },
  download: { outline: (<><path d="M12 4v12" /><path d="m7 11 5 5 5-5" /><path d="M5 20h14" /></>) },
  upload: { outline: (<><path d="M12 16V4" /><path d="m7 9 5-5 5 5" /><path d="M5 20h14" /></>) },
  'arrow-back': { outline: (<><path d="M19 12H5" /><path d="m12 19-7-7 7-7" /></>) },
  'arrow-forward': { outline: (<><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></>) },
  'arrow-up': { outline: (<><path d="M12 19V5" /><path d="m5 12 7-7 7 7" /></>) },
  'arrow-down': { outline: (<><path d="M12 5v14" /><path d="m5 12 7 7 7-7" /></>) },
  'chevron-right': { outline: <path d="m9 6 6 6-6 6" /> },
  'chevron-left': { outline: <path d="m15 6-6 6 6 6" /> },
  'chevron-down': { outline: <path d="m6 9 6 6 6-6" /> },
  'chevron-up': { outline: <path d="m18 15-6-6-6 6" /> },
  'chevron-right-double': { outline: (<><path d="m7 6 5 6-5 6" /><path d="m13 6 5 6-5 6" /></>) },
  'chevron-left-double': { outline: (<><path d="m17 6-5 6 5 6" /><path d="m11 6-5 6 5 6" /></>) },
  refresh: { outline: (<><path d="M21 12a9 9 0 1 1-2.6-6.36" /><path d="M21 4v5h-5" /></>) },
  autorenew: { outline: (<><path d="M4.5 9a8 8 0 0 1 13-3l2.5 2.5" /><path d="M20 4v4.5h-4.5" /><path d="M19.5 15a8 8 0 0 1-13 3L4 15.5" /><path d="M4 20v-4.5h4.5" /></>) },
  'more-vertical': { outline: (<>{dot(12, 5)}{dot(12, 12)}{dot(12, 19)}</>) },
  'more-horizontal': { outline: (<>{dot(5, 12)}{dot(12, 12)}{dot(19, 12)}</>) },
  star: {
    outline: <path d="M12 3.5l2.7 5.5 6 .9-4.35 4.2 1.03 6L12 17.77 6.62 20.1l1.03-6L3.3 9.9l6-.9z" />,
    solid: <path d="M12 3.5l2.7 5.5 6 .9-4.35 4.2 1.03 6L12 17.77 6.62 20.1l1.03-6L3.3 9.9l6-.9z" fill="currentColor" stroke="none" />,
  },
  settings: { outline: (<><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.6a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" /></>) },
  done: { outline: <path d="M5 12.5 9.5 17 19 7" /> },
  'check-circle': {
    outline: (<><circle cx="12" cy="12" r="9" /><path d="m8.5 12 2.5 2.5 4.5-5" /></>),
    solid: (<><circle cx="12" cy="12" r="9" fill="currentColor" stroke="none" /><path d="m8.5 12 2.5 2.5 4.5-5" stroke="#fff" strokeWidth="2" fill="none" /></>),
  },
  'add-circle': {
    outline: (<><circle cx="12" cy="12" r="9" /><path d="M12 8v8" /><path d="M8 12h8" /></>),
    solid: (<><circle cx="12" cy="12" r="9" fill="currentColor" stroke="none" /><path d="M12 8v8" stroke="#fff" strokeWidth="2" /><path d="M8 12h8" stroke="#fff" strokeWidth="2" /></>),
  },
  cancel: {
    outline: (<><circle cx="12" cy="12" r="9" /><path d="m9 9 6 6" /><path d="m15 9-6 6" /></>),
    solid: (<><circle cx="12" cy="12" r="9" fill="currentColor" stroke="none" /><path d="m9 9 6 6" stroke="#fff" strokeWidth="2" /><path d="m15 9-6 6" stroke="#fff" strokeWidth="2" /></>),
  },
  delete: { outline: (<><path d="M4 7h16" /><path d="M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" /><path d="M6 7l1 13a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1l1-13" /><path d="M10 11v6" /><path d="M14 11v6" /></>) },
  alarm: { outline: (<><path d="M18 8a6 6 0 1 0-12 0c0 7-2.5 8-2.5 8h17S18 15 18 8" /><path d="M13.7 21a2 2 0 0 1-3.4 0" /></>) },
  user: { outline: (<><circle cx="12" cy="8" r="4" /><path d="M4 20a8 8 0 0 1 16 0" /></>) },
  share: { outline: (<><circle cx="6" cy="12" r="2.5" /><circle cx="18" cy="6" r="2.5" /><circle cx="18" cy="18" r="2.5" /><path d="m8.2 10.8 7.6-3.6" /><path d="m8.2 13.2 7.6 3.6" /></>) },
  'toggle-on': { outline: (<><rect x="2" y="7" width="20" height="10" rx="5" /><circle cx="17" cy="12" r="3" fill="currentColor" stroke="none" /></>) },
  'toggle-off': { outline: (<><rect x="2" y="7" width="20" height="10" rx="5" /><circle cx="7" cy="12" r="3" fill="currentColor" stroke="none" /></>) },
  write: { outline: (<><path d="M4 20h4L18 10l-4-4L4 16z" /><path d="m13 7 4 4" /></>) },
  bookmark: {
    outline: <path d="M6 4h12v17l-6-4-6 4z" />,
    solid: <path d="M6 4h12v17l-6-4-6 4z" fill="currentColor" stroke="none" />,
  },
  alert: {
    outline: (<><circle cx="12" cy="12" r="9" /><path d="M12 7.5v5.5" />{dot(12, 16.2, 1.1)}</>),
    solid: (<><circle cx="12" cy="12" r="9" fill="currentColor" stroke="none" /><path d="M12 7.5v5.5" stroke="#fff" strokeWidth="2" />{<circle cx="12" cy="16.2" r="1.1" fill="#fff" stroke="none" />}</>),
  },
  warning: {
    outline: (<><path d="M12 3.5 21.5 20H2.5z" /><path d="M12 9.5v4.5" />{dot(12, 17, 1.1)}</>),
    solid: (<><path d="M12 3.5 21.5 20H2.5z" fill="currentColor" stroke="none" /><path d="M12 9.5v4.5" stroke="#fff" strokeWidth="2" />{<circle cx="12" cy="17" r="1.1" fill="#fff" stroke="none" />}</>),
  },
  info: {
    outline: (<><circle cx="12" cy="12" r="9" /><path d="M12 11v6" />{dot(12, 7.8, 1.1)}</>),
    solid: (<><circle cx="12" cy="12" r="9" fill="currentColor" stroke="none" /><path d="M12 11v6" stroke="#fff" strokeWidth="2" />{<circle cx="12" cy="7.8" r="1.1" fill="#fff" stroke="none" />}</>),
  },
  image: { outline: (<><rect x="3" y="4" width="18" height="16" rx="2" /><circle cx="8.5" cy="9.5" r="1.5" /><path d="m4 19 5-5 3 3 3-3 5 5" /></>) },
} satisfies Record<string, IconDef>;

export type IconName = keyof typeof icons;
export const iconNames = Object.keys(icons) as IconName[];
