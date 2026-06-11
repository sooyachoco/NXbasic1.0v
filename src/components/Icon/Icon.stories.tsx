import type { Meta, StoryObj } from '@storybook/react';
import { Icon } from './Icon';
import { iconNames } from './icons';

const meta: Meta<typeof Icon> = {
  title: 'Foundation/Icon',
  component: Icon,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  argTypes: {
    name: { control: 'select', options: iconNames },
    variant: { control: 'inline-radio', options: ['light', 'regular', 'solid'] },
    color: {
      control: 'select',
      options: ['500', '400', '300', '200', 'primarybrand', 'success', 'error', 'caution', 'info'],
    },
    size: { control: { type: 'range', min: 12, max: 64, step: 2 } },
  },
  args: { name: 'search', variant: 'regular', size: 24 },
};
export default meta;

type Story = StoryObj<typeof Icon>;

export const Playground: Story = {};

export const Gallery: Story = {
  parameters: { layout: 'fullscreen', backgrounds: { default: 'sub' } },
  render: (args) => (
    <div className="nbx-page">
      <header className="nbx-hero">
        <span className="nbx-eyebrow">Foundation</span>
        <h1 className="nbx-title">Icon</h1>
        <p className="nbx-lead">
          24×24 그리드 기준의 아이콘 세트입니다. <code className="nbx-chip">light</code>{' '}
          <code className="nbx-chip">regular</code> <code className="nbx-chip">solid</code> 변형과
          디자인 토큰 색상을 지원합니다.
        </p>
      </header>
      <div className="nbx-icon-grid">
        {iconNames.map((name) => (
          <div key={name} className="nbx-icon-card">
            <Icon {...args} name={name} size={26} />
            <span className="nbx-icon-card__name">{name}</span>
          </div>
        ))}
      </div>
    </div>
  ),
};

export const Variants: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 32, alignItems: 'center' }}>
      {(['light', 'regular', 'solid'] as const).map((v) => (
        <div key={v} style={{ textAlign: 'center' }}>
          <div style={{ display: 'flex', gap: 12 }}>
            <Icon name="favorite" variant={v} size={28} />
            <Icon name="star" variant={v} size={28} />
            <Icon name="check-circle" variant={v} size={28} />
            <Icon name="info" variant={v} size={28} />
          </div>
          <p style={{ fontSize: 12, color: 'var(--color-bc-600)', marginTop: 8 }}>{v}</p>
        </div>
      ))}
    </div>
  ),
};

export const Colors: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 16 }}>
      <Icon name="info" color="info" size={28} />
      <Icon name="check-circle" variant="solid" color="success" size={28} />
      <Icon name="cancel" variant="solid" color="error" size={28} />
      <Icon name="warning" variant="solid" color="caution" size={28} />
      <Icon name="settings" color="primarybrand" size={28} />
      <Icon name="user" color="400" size={28} />
    </div>
  ),
};
