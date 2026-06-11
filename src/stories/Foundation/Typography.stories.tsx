import type { Meta, StoryObj } from '@storybook/react';
import { defaultTypeScale, fontWeights } from '../../tokens/tokens';

const meta: Meta = {
  title: 'Foundation/Typography',
  parameters: { layout: 'fullscreen', backgrounds: { default: 'sub' } },
};
export default meta;

type Story = StoryObj;

export const Scale: Story = {
  render: () => (
    <div className="nbx-page">
      <header className="nbx-hero">
        <span className="nbx-eyebrow">Foundation</span>
        <h1 className="nbx-title">Typography</h1>
        <p className="nbx-lead">
          기본 서체는 <strong>Noto Sans KR</strong>입니다. Default 스케일은 11–54px의 13단계로
          구성되며, Light·Regular·Medium·Bold 4가지 굵기를 지원합니다.
        </p>
      </header>

      <section className="nbx-section">
        <div className="nbx-section__head">
          <h2 className="nbx-section__title">Type Scale</h2>
          <p className="nbx-section__desc">size / line-height · letter-spacing</p>
        </div>
        <div className="nbx-type-list">
          {defaultTypeScale.map((t) => (
            <div key={t.name} className="nbx-type-row">
              <span className="nbx-chip">{t.size}px</span>
              <div className="nbx-type-meta">
                <code className="nbx-type-spec">{t.name}</code>
                <code className="nbx-type-spec">
                  {t.lineHeight}px · {t.letterSpacing}
                </code>
              </div>
              <span className={`${t.className} w-medium nbx-type-sample`}>
                다람쥐 헌 쳇바퀴에 타고파 Aa Bb 0123
              </span>
            </div>
          ))}
        </div>
      </section>

      <section className="nbx-section">
        <div className="nbx-section__head">
          <h2 className="nbx-section__title">Font Weights</h2>
          <p className="nbx-section__desc">Noto Sans KR</p>
        </div>
        {fontWeights.map((w) => (
          <div key={w.name} className="nbx-weight-row">
            <div className="nbx-type-meta">
              <span style={{ fontWeight: 700, color: 'var(--color-bc-1000)' }}>{w.name}</span>
              <code className="nbx-type-spec">font-weight: {w.value}</code>
            </div>
            <span className={`type-default-24 ${w.className}`} style={{ color: 'var(--color-bc-1000)' }}>
              다람쥐 헌 쳇바퀴에 타고파 Aa 123
            </span>
          </div>
        ))}
      </section>
    </div>
  ),
};
