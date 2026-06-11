import React from 'react';
import './Link.css';

export type LinkSemanticColor = 'primary' | 'secondary' | 'danger';
export type LinkUnderlineType = 'none' | 'hover' | 'always';

export interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  semanticColor?: LinkSemanticColor;
  underlineType?: LinkUnderlineType;
  ref?: React.Ref<HTMLAnchorElement>;
}

export function Link({
  semanticColor = 'primary',
  underlineType = 'hover',
  children,
  className,
  ref,
  ...rest
}: LinkProps) {
  const classes = [
    'nb-link',
    `nb-link--${semanticColor}`,
    `nb-link--underline-${underlineType}`,
    className ?? '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <a ref={ref} className={classes} {...rest}>
      {children}
    </a>
  );
}

export default Link;
