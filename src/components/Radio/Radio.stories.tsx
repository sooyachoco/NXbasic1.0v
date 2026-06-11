import type { Meta, StoryObj } from '@storybook/react';
import { Radio } from './Radio';

const meta: Meta<typeof Radio> = {
  title: 'Components/Radio',
  component: Radio,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  argTypes: {
    size: { control: 'inline-radio', options: ['l', 'm', 's'] },
    direction: { control: 'inline-radio', options: ['row', 'column'] },
  },
  args: {
    size: 'm',
    direction: 'row',
    defaultValue: 'a',
    items: [
      { label: '옵션 A', value: 'a' },
      { label: '옵션 B', value: 'b' },
      { label: '옵션 C (비활성)', value: 'c', disabled: true },
    ],
  },
};
export default meta;

type Story = StoryObj<typeof Radio>;

export const Playground: Story = {};

export const Column: Story = { args: { direction: 'column' } };

export const Sizes: Story = {
  render: (args) => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <Radio {...args} size="l" />
      <Radio {...args} size="m" />
      <Radio {...args} size="s" />
    </div>
  ),
};
