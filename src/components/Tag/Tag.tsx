import React from 'react';
import './Tag.css';

export type TagSize = 'l' | 'm' | 's';
export type TagVariant = 'filled' | 'outlined';
export type TagSemanticColor = 'primary' | 'secondary' | 'success' | 'danger';

export interface TagProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onSelect'> {
  size?: TagSize;
  variant?: TagVariant;
  semanticColor?: TagSemanticColor;
  disabled?: boolean;
  /** 삭제 버튼 노출 */
  hasDelete?: boolean;
  onDelete?: (e: React.MouseEvent) => void;
}

export function Tag({
  size = 'm',
  variant = 'filled',
  semanticColor = 'secondary',
  disabled = false,
  hasDelete = false,
  onDelete,
  children,
  className,
  ...rest
}: TagProps) {
  const classes = [
    'nb-tag',
    `nb-tag--${size}`,
    `nb-tag--${variant}`,
    `nb-tag--${semanticColor}`,
    disabled ? 'nb-tag--disabled' : '',
    className ?? '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={classes} {...rest}>
      <span className="nb-tag__label">{children}</span>
      {hasDelete && (
        <button
          type="button"
          className="nb-tag__delete"
          aria-label="삭제"
          disabled={disabled}
          onClick={onDelete}
        >
          ×
        </button>
      )}
    </div>
  );
}

export default Tag;
