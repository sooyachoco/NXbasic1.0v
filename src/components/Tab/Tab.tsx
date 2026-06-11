import React, { useState } from 'react';
import './Tab.css';

export type TabType = 'text' | 'underline' | 'box' | 'fill' | 'fill-justify';
export type TabSize = 's' | 'm' | 'xs';

export interface TabItem {
  value: string;
  label: React.ReactNode;
  disabled?: boolean;
}

export interface TabProps {
  items: TabItem[];
  /** 패널 컨텐츠 (value 매칭) */
  contents?: { value: string; children: React.ReactNode }[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  tabType?: TabType;
  size?: TabSize;
}

export function Tab({
  items,
  contents,
  value,
  defaultValue,
  onChange,
  tabType = 'underline',
  size = 'm',
}: TabProps) {
  const isControlled = value !== undefined;
  const [internal, setInternal] = useState(defaultValue ?? items[0]?.value ?? '');
  const active = isControlled ? value : internal;

  const select = (v: string) => {
    if (!isControlled) setInternal(v);
    onChange?.(v);
  };

  const activeContent = contents?.find((c) => c.value === active);

  return (
    <div className="nb-tab">
      <div
        className={`nb-tab__list nb-tab__list--${tabType} nb-tab__list--${size}`}
        role="tablist"
      >
        {items.map((item) => (
          <button
            key={item.value}
            type="button"
            role="tab"
            aria-selected={active === item.value}
            disabled={item.disabled}
            className={`nb-tab__item ${active === item.value ? 'nb-tab__item--active' : ''}`}
            onClick={() => select(item.value)}
          >
            {item.label}
          </button>
        ))}
      </div>
      {activeContent && (
        <div className="nb-tab__panel" role="tabpanel">
          {activeContent.children}
        </div>
      )}
    </div>
  );
}

export default Tab;
