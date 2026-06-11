import React, { useEffect, useRef } from 'react';
import './Checkbox.css';

export type CheckboxSize = 'l' | 'm' | 's';

export interface CheckboxProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  size?: CheckboxSize;
  /** 에러(유효성 실패) 상태 */
  error?: boolean;
  /** 중간 상태 */
  indeterminate?: boolean;
  /** 라벨 텍스트 */
  label?: React.ReactNode;
}

export function Checkbox({
  size = 'm',
  error = false,
  indeterminate = false,
  label,
  disabled,
  className,
  id,
  ...rest
}: CheckboxProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const autoId = React.useId();
  const inputId = id ?? autoId;

  useEffect(() => {
    if (inputRef.current) inputRef.current.indeterminate = indeterminate;
  }, [indeterminate]);

  const classes = [
    'nb-checkbox',
    `nb-checkbox--${size}`,
    error ? 'nb-checkbox--error' : '',
    disabled ? 'nb-checkbox--disabled' : '',
    className ?? '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <label className={classes} htmlFor={inputId}>
      <span className="nb-checkbox__box">
        <input
          ref={inputRef}
          id={inputId}
          type="checkbox"
          disabled={disabled}
          {...rest}
        />
        <span className="nb-checkbox__mark" aria-hidden="true" />
      </span>
      {label != null && <span className="nb-checkbox__label">{label}</span>}
    </label>
  );
}

export default Checkbox;
