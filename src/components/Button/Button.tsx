import React from 'react';
import './Button.css';

export type ButtonSize = 'l' | 'm' | 's' | 'xs' | 'xxs';
export type ButtonVariant = 'filled' | 'outlined' | 'ghost';
export type ButtonSemanticColor =
  | 'primary'
  | 'secondary'
  | 'danger'
  | 'success';

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** 버튼 크기 */
  size?: ButtonSize;
  /** 시각 스타일 */
  variant?: ButtonVariant;
  /** 의미 색상 */
  semanticColor?: ButtonSemanticColor;
  /** 로딩 상태 (스피너 표시 + 비활성) */
  loading?: boolean;
  ref?: React.Ref<HTMLButtonElement>;
}

export function Button({
  size = 'm',
  variant = 'filled',
  semanticColor = 'primary',
  loading = false,
  disabled,
  children,
  className,
  ref,
  ...rest
}: ButtonProps) {
  const classes = [
    'nb-button',
    `nb-button--${size}`,
    `nb-button--${variant}`,
    `nb-button--${semanticColor}`,
    loading ? 'nb-button--loading' : '',
    className ?? '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button
      ref={ref}
      className={classes}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...rest}
    >
      {loading && <span className="nb-button__spinner" aria-hidden="true" />}
      <span className="nb-button__label">{children}</span>
    </button>
  );
}

export default Button;
