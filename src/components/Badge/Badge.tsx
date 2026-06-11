import React from 'react';
import './Badge.css';

export type BadgeSize = 'l' | 'm' | 's' | 'xs';
export type BadgeVariant = 'filled' | 'outlined';
export type BadgeShape = 'round' | 'square';
export type BadgePastelColor =
  | 'blue'
  | 'cyan'
  | 'teal'
  | 'green'
  | 'yellow'
  | 'orange'
  | 'red'
  | 'pink'
  | 'purple'
  | 'grayblue';

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: BadgeSize;
  variant?: BadgeVariant;
  shape?: BadgeShape;
  /** 파스텔 색상 팔레트 */
  pastelColor?: BadgePastelColor;
  ref?: React.Ref<HTMLDivElement>;
}

export function Badge({
  size = 'm',
  variant = 'filled',
  shape = 'round',
  pastelColor = 'blue',
  children,
  className,
  ref,
  ...rest
}: BadgeProps) {
  const classes = [
    'nb-badge',
    `nb-badge--${size}`,
    `nb-badge--${variant}`,
    `nb-badge--${shape}`,
    `nb-badge--${pastelColor}`,
    className ?? '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div ref={ref} className={classes} {...rest}>
      {children}
    </div>
  );
}

export default Badge;
