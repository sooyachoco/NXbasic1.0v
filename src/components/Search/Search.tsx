import { useState } from 'react';
import './Search.css';

export type SearchSize = 'l' | 'm' | 's';

export interface SearchProps {
  size?: SearchSize;
  placeholder?: string;
  value?: string;
  defaultValue?: string;
  disabled?: boolean;
  onChange?: (value: string) => void;
  onSearch?: (value: string) => void;
}

export function Search({
  size = 'm',
  placeholder = '검색어를 입력하세요',
  value,
  defaultValue = '',
  disabled = false,
  onChange,
  onSearch,
}: SearchProps) {
  const isControlled = value !== undefined;
  const [internal, setInternal] = useState(defaultValue);
  const current = isControlled ? value : internal;

  const update = (v: string) => {
    if (!isControlled) setInternal(v);
    onChange?.(v);
  };

  return (
    <div className={`nb-search nb-search--${size} ${disabled ? 'nb-search--disabled' : ''}`}>
      <span className="nb-search__icon" aria-hidden="true">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
          <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
          <path d="m20 20-3-3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </span>
      <input
        className="nb-search__input"
        type="search"
        placeholder={placeholder}
        value={current}
        disabled={disabled}
        onChange={(e) => update(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter') onSearch?.(current);
        }}
      />
      {current && !disabled && (
        <button
          type="button"
          className="nb-search__clear"
          aria-label="지우기"
          onClick={() => update('')}
        >
          ×
        </button>
      )}
    </div>
  );
}

export default Search;
