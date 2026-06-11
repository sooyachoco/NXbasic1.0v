import React, { useState } from 'react';
import './Radio.css';

export type RadioSize = 'l' | 'm' | 's';

export interface RadioItem {
  label: React.ReactNode;
  value: string;
  disabled?: boolean;
}

export interface RadioProps {
  items: RadioItem[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  size?: RadioSize;
  /** 배치 방향 */
  direction?: 'row' | 'column';
  name?: string;
}

export function Radio({
  items,
  value,
  defaultValue,
  onChange,
  size = 'm',
  direction = 'row',
  name,
}: RadioProps) {
  const isControlled = value !== undefined;
  const [internal, setInternal] = useState(defaultValue ?? '');
  const selected = isControlled ? value : internal;
  const autoName = React.useId();
  const groupName = name ?? autoName;

  const handleChange = (v: string) => {
    if (!isControlled) setInternal(v);
    onChange?.(v);
  };

  return (
    <div
      className={`nb-radio-group nb-radio-group--${direction}`}
      role="radiogroup"
    >
      {items.map((item) => {
        const classes = [
          'nb-radio',
          `nb-radio--${size}`,
          item.disabled ? 'nb-radio--disabled' : '',
        ]
          .filter(Boolean)
          .join(' ');
        return (
          <label key={item.value} className={classes}>
            <span className="nb-radio__circle">
              <input
                type="radio"
                name={groupName}
                value={item.value}
                checked={selected === item.value}
                disabled={item.disabled}
                onChange={() => handleChange(item.value)}
              />
              <span className="nb-radio__dot" aria-hidden="true" />
            </span>
            <span className="nb-radio__label">{item.label}</span>
          </label>
        );
      })}
    </div>
  );
}

export default Radio;
