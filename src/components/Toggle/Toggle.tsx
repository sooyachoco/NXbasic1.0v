import React, { useState } from 'react';
import './Toggle.css';

export type ToggleSize = 'l' | 'm' | 's';
export type ToggleSemanticColor =
  | 'primary'
  | 'success'
  | 'error'
  | 'info'
  | 'caution';

export interface ToggleProps {
  checked?: boolean;
  defaultChecked?: boolean;
  disabled?: boolean;
  onChange?: (checked: boolean) => void;
  size?: ToggleSize;
  semanticColor?: ToggleSemanticColor;
  label?: string;
  labelPosition?: 'left' | 'right';
  ref?: React.Ref<HTMLButtonElement>;
}

export function Toggle({
  checked,
  defaultChecked = false,
  disabled = false,
  onChange,
  size = 'm',
  semanticColor = 'primary',
  label,
  labelPosition = 'right',
  ref,
}: ToggleProps) {
  const isControlled = checked !== undefined;
  const [internal, setInternal] = useState(defaultChecked);
  const isOn = isControlled ? checked : internal;

  const toggle = () => {
    if (disabled) return;
    const next = !isOn;
    if (!isControlled) setInternal(next);
    onChange?.(next);
  };

  const classes = [
    'nb-toggle',
    `nb-toggle--${size}`,
    `nb-toggle--${semanticColor}`,
    isOn ? 'nb-toggle--on' : '',
    disabled ? 'nb-toggle--disabled' : '',
  ]
    .filter(Boolean)
    .join(' ');

  const control = (
    <button
      ref={ref}
      type="button"
      role="switch"
      aria-checked={isOn}
      aria-label={label}
      disabled={disabled}
      className={classes}
      onClick={toggle}
    >
      <span className="nb-toggle__thumb" />
    </button>
  );

  if (!label) return control;

  return (
    <label className={`nb-toggle-wrap nb-toggle-wrap--${labelPosition}`}>
      {labelPosition === 'left' && <span className="nb-toggle__label">{label}</span>}
      {control}
      {labelPosition === 'right' && <span className="nb-toggle__label">{label}</span>}
    </label>
  );
}

export default Toggle;
