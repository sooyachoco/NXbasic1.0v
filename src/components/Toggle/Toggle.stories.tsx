import type { Meta, StoryObj } from '@storybook/react';
import { Toggle } from './Toggle';

const meta: Meta<typeof Toggle> = {
  title: 'Components/Toggle',
  component: Toggle,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  argTypes: {
    size: { control: 'inline-radio', options: ['l', 'm', 's'] },
    semanticColor: { control: 'inline-radio', options: ['primary', 'success', 'error', 'info', 'caution'] },
    disabled: { control: 'boolean' },
    labelPosition: { control: 'inline-radio', options: ['left', 'right'] },
  },
  args: { size: 'm', semanticColor: 'primary', defaultChecked: true },
};
export default meta;

type Story = StoryObj<typeof Toggle>;

export const Playground: Story = {};

export const Sizes: Story = {
  render: (args) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
      <Toggle {...args} size="l" />
      <Toggle {...args} size="m" />
      <Toggle {...args} size="s" />
    </div>
  ),
};

export const Colors: Story = {
  render: (args) => (
    <div style={{ display: 'flex', gap: 16 }}>
      <Toggle {...args} semanticColor="primary" />
      <Toggle {...args} semanticColor="success" />
      <Toggle {...args} semanticColor="error" />
      <Toggle {...args} semanticColor="info" />
      <Toggle {...args} semanticColor="caution" />
    </div>
  ),
};

export const WithLabel: Story = {
  args: { label: '알림 받기' },
};

export const States: Story = {
  render: (args) => (
    <div style={{ display: 'flex', gap: 16 }}>
      <Toggle {...args} defaultChecked={false} />
      <Toggle {...args} defaultChecked />
      <Toggle {...args} disabled />
      <Toggle {...args} disabled defaultChecked />
    </div>
  ),
};
