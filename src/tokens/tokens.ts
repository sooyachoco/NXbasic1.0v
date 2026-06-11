/**
 * Nexon Basic 1.0 — Design Tokens (TypeScript)
 * Figma FOUNDATION 에서 추출한 토큰의 구조화 데이터.
 * 스타일북 Foundation 스토리와 컴포넌트에서 참조한다.
 */

export interface ColorToken {
  name: string;
  cssVar: string;
  hex: string;
}

export interface ColorGroup {
  title: string;
  description: string;
  colors: ColorToken[];
}

export const colorGroups: ColorGroup[] = [
  {
    title: 'Basic Color',
    description: '기본 그레이스케일. 텍스트, 보더, 비활성 상태 등에 사용.',
    colors: [
      { name: 'BC100', cssVar: '--color-bc-100', hex: '#E8EBF2' },
      { name: 'BC200', cssVar: '--color-bc-200', hex: '#D2D6E0' },
      { name: 'BC300', cssVar: '--color-bc-300', hex: '#C6CCD7' },
      { name: 'BC400', cssVar: '--color-bc-400', hex: '#B1B7C4' },
      { name: 'BC500', cssVar: '--color-bc-500', hex: '#A1A7B5' },
      { name: 'BC600', cssVar: '--color-bc-600', hex: '#8F96A3' },
      { name: 'BC700', cssVar: '--color-bc-700', hex: '#747A86' },
      { name: 'BC800', cssVar: '--color-bc-800', hex: '#51555D' },
      { name: 'BC900', cssVar: '--color-bc-900', hex: '#3D4148' },
      { name: 'BC1000', cssVar: '--color-bc-1000', hex: '#17191C' },
    ],
  },
  {
    title: 'Point Color',
    description: '브랜드 포인트 블루. 주요 액션, 강조, 링크에 사용.',
    colors: [
      { name: 'PC100', cssVar: '--color-pc-100', hex: '#ECF1F9' },
      { name: 'PC200', cssVar: '--color-pc-200', hex: '#CCE2FF' },
      { name: 'PC300', cssVar: '--color-pc-300', hex: '#B8D7FF' },
      { name: 'PC400', cssVar: '--color-pc-400', hex: '#8FBFFF' },
      { name: 'PC500', cssVar: '--color-pc-500', hex: '#6BABFF' },
      { name: 'PC600', cssVar: '--color-pc-600', hex: '#57A0FF' },
      { name: 'PC700', cssVar: '--color-pc-700', hex: '#3D91FF' },
      { name: 'PC800', cssVar: '--color-pc-800', hex: '#0A74FF' },
      { name: 'PC900', cssVar: '--color-pc-900', hex: '#0056C7' },
      { name: 'PC1000', cssVar: '--color-pc-1000', hex: '#1E4B85' },
    ],
  },
  {
    title: 'On Surface',
    description: '표면 위에 올라가는 배경/텍스트 레이어.',
    colors: [
      { name: 'LB100', cssVar: '--color-lb-100', hex: '#FCFCFD' },
      { name: 'LB200', cssVar: '--color-lb-200', hex: '#F9FAFB' },
      { name: 'LB300', cssVar: '--color-lb-300', hex: '#EEF1F6' },
      { name: 'PB150', cssVar: '--color-pb-150', hex: '#A0A9BA' },
      { name: 'DB100', cssVar: '--color-db-100', hex: '#393C41' },
      { name: 'DB200', cssVar: '--color-db-200', hex: '#26282C' },
    ],
  },
  {
    title: 'Theme / Red',
    description: '에러, 위험, 삭제 상태.',
    colors: [
      { name: 'R100', cssVar: '--color-r-100', hex: '#FEE1E1' },
      { name: 'R200', cssVar: '--color-r-200', hex: '#EF5D5D' },
      { name: 'R300', cssVar: '--color-r-300', hex: '#D84141' },
    ],
  },
  {
    title: 'Theme / Blue',
    description: '정보성 상태.',
    colors: [
      { name: 'B100', cssVar: '--color-b-100', hex: '#E5F8FF' },
      { name: 'B200', cssVar: '--color-b-200', hex: '#2EC7FF' },
      { name: 'B300', cssVar: '--color-b-300', hex: '#00ABF5' },
    ],
  },
  {
    title: 'Theme / Yellow',
    description: '주의, 경고 상태.',
    colors: [
      { name: 'Y100', cssVar: '--color-y-100', hex: '#FFF2D1' },
      { name: 'Y200', cssVar: '--color-y-200', hex: '#FFBB00' },
      { name: 'Y300', cssVar: '--color-y-300', hex: '#DD7F13' },
    ],
  },
  {
    title: 'Theme / Green',
    description: '성공, 완료 상태.',
    colors: [
      { name: 'G100', cssVar: '--color-g-100', hex: '#E0FAE9' },
      { name: 'G200', cssVar: '--color-g-200', hex: '#59E387' },
      { name: 'G300', cssVar: '--color-g-300', hex: '#26A138' },
    ],
  },
  {
    title: 'Theme / Purple',
    description: '보조 강조.',
    colors: [
      { name: 'PP100', cssVar: '--color-pp-100', hex: '#F7F0FF' },
      { name: 'PP200', cssVar: '--color-pp-200', hex: '#9747FF' },
      { name: 'PP300', cssVar: '--color-pp-300', hex: '#6C10E5' },
    ],
  },
  {
    title: 'Theme / Point Blue',
    description: '보조 블루 강조.',
    colors: [
      { name: 'PB100', cssVar: '--color-pblue-100', hex: '#EBEFFF' },
      { name: 'PB200', cssVar: '--color-pblue-200', hex: '#4D76FF' },
      { name: 'PB300', cssVar: '--color-pblue-300', hex: '#214BD4' },
    ],
  },
  {
    title: 'Theme / Pink',
    description: '보조 강조.',
    colors: [
      { name: 'P100', cssVar: '--color-p-100', hex: '#FCD9EE' },
      { name: 'P200', cssVar: '--color-p-200', hex: '#EF4EAE' },
      { name: 'P300', cssVar: '--color-p-300', hex: '#C20F7B' },
    ],
  },
];

export interface TypeToken {
  name: string;
  className: string;
  size: number;
  lineHeight: number;
  letterSpacing: number;
}

/** Default 타이포 스케일 (주 본문/제목 계열) */
export const defaultTypeScale: TypeToken[] = [
  { name: 'default_54', className: 'type-default-54', size: 54, lineHeight: 82, letterSpacing: -0.5 },
  { name: 'default_48', className: 'type-default-48', size: 48, lineHeight: 72, letterSpacing: -0.5 },
  { name: 'default_42', className: 'type-default-42', size: 42, lineHeight: 64, letterSpacing: -0.5 },
  { name: 'default_36', className: 'type-default-36', size: 36, lineHeight: 54, letterSpacing: -0.45 },
  { name: 'default_32', className: 'type-default-32', size: 32, lineHeight: 48, letterSpacing: -0.45 },
  { name: 'default_28', className: 'type-default-28', size: 28, lineHeight: 42, letterSpacing: -0.43 },
  { name: 'default_24', className: 'type-default-24', size: 24, lineHeight: 36, letterSpacing: -0.43 },
  { name: 'default_20', className: 'type-default-20', size: 20, lineHeight: 30, letterSpacing: -0.43 },
  { name: 'default_18', className: 'type-default-18', size: 18, lineHeight: 28, letterSpacing: -0.4 },
  { name: 'default_16', className: 'type-default-16', size: 16, lineHeight: 24, letterSpacing: -0.35 },
  { name: 'default_14', className: 'type-default-14', size: 14, lineHeight: 22, letterSpacing: -0.3 },
  { name: 'default_12', className: 'type-default-12', size: 12, lineHeight: 18, letterSpacing: -0.26 },
  { name: 'default_11', className: 'type-default-11', size: 11, lineHeight: 18, letterSpacing: -0.26 },
];

export const fontWeights = [
  { name: 'Light', value: 300, className: 'w-light' },
  { name: 'Regular', value: 400, className: 'w-regular' },
  { name: 'Medium', value: 500, className: 'w-medium' },
  { name: 'Bold', value: 700, className: 'w-bold' },
];
