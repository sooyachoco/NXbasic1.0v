import { icons, type IconDef, type IconName } from './icons';

export type IconVariant = 'light' | 'regular' | 'solid';
export type IconColor =
  | 'info'
  | '500'
  | '500-inverse'
  | '400'
  | '300'
  | '200'
  | 'primarybrand'
  | 'primarycontrast'
  | 'secondary'
  | 'tertiary'
  | 'success'
  | 'error'
  | 'caution';

export interface IconProps {
  /** 아이콘 이름 (kebab-case) */
  name: IconName;
  /** 스타일 변형. 일부 아이콘만 solid 지원 */
  variant?: IconVariant;
  /** 디자인 토큰 색상. 미지정 시 텍스트 색 상속 */
  color?: IconColor;
  /** 픽셀 크기 (정사각) */
  size?: number;
  className?: string;
  'aria-label'?: string;
}

const colorMap: Record<IconColor, string> = {
  '500': 'var(--color-bc-1000)',
  '500-inverse': '#ffffff',
  '400': 'var(--color-bc-700)',
  '300': 'var(--color-bc-500)',
  '200': 'var(--color-bc-300)',
  info: 'var(--color-b-300)',
  primarybrand: 'var(--color-pc-800)',
  primarycontrast: '#ffffff',
  secondary: 'var(--color-bc-700)',
  tertiary: 'var(--color-bc-500)',
  success: 'var(--color-g-300)',
  error: 'var(--color-r-300)',
  caution: 'var(--color-y-300)',
};

export function Icon({
  name,
  variant = 'regular',
  color,
  size = 24,
  className,
  'aria-label': ariaLabel,
}: IconProps) {
  const def = icons[name] as IconDef;
  const useSolid = variant === 'solid' && def.solid != null;
  const content = useSolid ? def.solid : def.outline;
  const strokeWidth = variant === 'light' ? 1.5 : 2;

  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={useSolid ? 'currentColor' : 'none'}
      stroke={useSolid ? 'none' : 'currentColor'}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ color: color ? colorMap[color] : undefined, flexShrink: 0 }}
      role={ariaLabel ? 'img' : 'presentation'}
      aria-label={ariaLabel}
      aria-hidden={ariaLabel ? undefined : true}
    >
      {content}
    </svg>
  );
}

export default Icon;
