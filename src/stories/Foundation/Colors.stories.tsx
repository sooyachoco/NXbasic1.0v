import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { colorGroups, type ColorGroup, type ColorToken } from '../../tokens/tokens';

function isLight(hex: string): boolean {
  const c = hex.replace('#', '');
  const r = parseInt(c.substring(0, 2), 16);
  const g = parseInt(c.substring(2, 4), 16);
  const b = parseInt(c.substring(4, 6), 16);
  return (r * 299 + g * 587 + b * 114) / 1000 > 150;
}

function Swatch({
  color,
  copied,
  onCopy,
}: {
  color: ColorToken;
  copied: 'hex' | 'var' | null;
  onCopy: (value: string, type: 'hex' | 'var') => void;
}) {
  const light = isLight(color.hex);
  return (
    <div className="nbx-swatch">
      <button
        type="button"
        className="nbx-swatch__chip nbx-swatch__chip--btn"
        style={{ background: color.hex, color: light ? '#17191C' : '#FFFFFF' }}
        title="클릭하여 HEX 복사"
        onClick={() => onCopy(color.hex, 'hex')}
      >
        <span className="nbx-swatch__copyhint">
          {copied === 'hex' ? '✓ 복사됨' : '클릭하여 복사'}
        </span>
        <span style={{ fontSize: 12, fontWeight: 700, opacity: 0.85 }}>{color.name}</span>
      </button>
      <div className="nbx-swatch__meta">
        <div className="nbx-swatch__name">{color.name}</div>
        <button
          type="button"
          className="nbx-swatch__copybtn"
          title="HEX 복사"
          onClick={() => onCopy(color.hex, 'hex')}
        >
          <span className="nbx-swatch__hex">{color.hex}</span>
          {copied === 'hex' && <span className="nbx-swatch__badge">복사됨</span>}
        </button>
        <button
          type="button"
          className="nbx-swatch__copybtn"
          title="CSS 변수 복사"
          onClick={() => onCopy(`var(${color.cssVar})`, 'var')}
        >
          <code className="nbx-swatch__var">{color.cssVar}</code>
          {copied === 'var' && <span className="nbx-swatch__badge">복사됨</span>}
        </button>
      </div>
    </div>
  );
}

function Palette() {
  const [copied, setCopied] = useState<{ key: string; type: 'hex' | 'var' } | null>(null);

  const handleCopy = (key: string, value: string, type: 'hex' | 'var') => {
    void navigator.clipboard?.writeText(value);
    setCopied({ key, type });
    window.setTimeout(() => setCopied((c) => (c?.key === key && c?.type === type ? null : c)), 1400);
  };

  const renderGroup = (group: ColorGroup) => (
    <section className="nbx-section" key={group.title}>
      <div className="nbx-section__head">
        <h2 className="nbx-section__title">{group.title}</h2>
        <p className="nbx-section__desc">{group.description}</p>
      </div>
      <div className="nbx-swatches">
        {group.colors.map((color) => {
          const key = `${group.title}-${color.name}`;
          const state = copied?.key === key ? copied.type : null;
          return (
            <Swatch
              key={color.name}
              color={color}
              copied={state}
              onCopy={(value, type) => handleCopy(key, value, type)}
            />
          );
        })}
      </div>
    </section>
  );

  return (
    <div className="nbx-page">
      <header className="nbx-hero">
        <span className="nbx-eyebrow">Foundation</span>
        <h1 className="nbx-title">Color</h1>
        <p className="nbx-lead">
          Nexon Basic 1.0의 색상 토큰입니다. 색상 칩이나 값을 <strong>클릭하면 HEX·CSS 변수가
          클립보드에 복사</strong>됩니다.
        </p>
      </header>
      {colorGroups.map(renderGroup)}
    </div>
  );
}

const meta: Meta = {
  title: 'Foundation/Color',
  parameters: { layout: 'fullscreen', backgrounds: { default: 'sub' } },
};
export default meta;

type Story = StoryObj;

export const Palette_: Story = {
  name: 'Palette',
  render: () => <Palette />,
};
