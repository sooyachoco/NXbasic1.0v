import { useEffect, useRef, useState } from 'react';
import './Dropdown.css';

export type DropdownSize = 'l' | 'm' | 's' | 'xs';
export type DropdownVariant = 'outlined' | 'ghost';

export interface DropdownItem {
  value: string;
  title: string;
  disabled?: boolean;
}

export interface DropdownProps {
  items: DropdownItem[];
  value?: string;
  defaultValue?: string;
  placeholder?: string;
  onChange?: (value: string) => void;
  size?: DropdownSize;
  variant?: DropdownVariant;
  error?: boolean;
  helperText?: string;
  disabled?: boolean;
}

export function Dropdown({
  items,
  value,
  defaultValue,
  placeholder = '선택하세요',
  onChange,
  size = 'm',
  variant = 'outlined',
  error = false,
  helperText,
  disabled = false,
}: DropdownProps) {
  const isControlled = value !== undefined;
  const [internal, setInternal] = useState(defaultValue ?? '');
  const selected = isControlled ? value : internal;
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  const selectedItem = items.find((i) => i.value === selected);

  const choose = (item: DropdownItem) => {
    if (item.disabled) return;
    if (!isControlled) setInternal(item.value);
    onChange?.(item.value);
    setOpen(false);
  };

  return (
    <div className="nb-dropdown" ref={rootRef}>
      <button
        type="button"
        className={[
          'nb-dropdown__trigger',
          `nb-dropdown__trigger--${size}`,
          `nb-dropdown__trigger--${variant}`,
          error ? 'nb-dropdown__trigger--error' : '',
          open ? 'nb-dropdown__trigger--open' : '',
        ]
          .filter(Boolean)
          .join(' ')}
        disabled={disabled}
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        <span className={selectedItem ? '' : 'nb-dropdown__placeholder'}>
          {selectedItem ? selectedItem.title : placeholder}
        </span>
        <span className={`nb-dropdown__caret ${open ? 'nb-dropdown__caret--up' : ''}`} aria-hidden="true">
          ▾
        </span>
      </button>
      {open && (
        <ul className="nb-dropdown__list" role="listbox">
          {items.map((item) => (
            <li key={item.value} role="option" aria-selected={item.value === selected}>
              <button
                type="button"
                className={[
                  'nb-dropdown__item',
                  item.value === selected ? 'nb-dropdown__item--selected' : '',
                  item.disabled ? 'nb-dropdown__item--disabled' : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
                disabled={item.disabled}
                onClick={() => choose(item)}
              >
                {item.title}
              </button>
            </li>
          ))}
        </ul>
      )}
      {helperText != null && (
        <p className={`nb-dropdown__helper ${error ? 'nb-dropdown__helper--error' : ''}`}>
          {helperText}
        </p>
      )}
    </div>
  );
}

export default Dropdown;
