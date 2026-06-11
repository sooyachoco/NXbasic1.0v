import type { Meta, StoryObj } from '@storybook/react';
import { Checkbox } from './Checkbox';

const meta: Meta<typeof Checkbox> = {
  title: 'Components/Checkbox',
  component: Checkbox,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  argTypes: {
    size: { control: 'inline-radio', options: ['l', 'm', 's'] },
    error: { control: 'boolean' },
    indeterminate: { control: 'boolean' },
    disabled: { control: 'boolean' },
    checked: { control: 'boolean' },
  },
  args: { label: '약관에 동의합니다', size: 'm' },
};
export default meta;

type Story = StoryObj<typeof Checkbox>;

export const Playground: Story = {};

export const States: Story = {
  render: (args) => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <Checkbox {...args} label="기본" />
      <Checkbox {...args} label="선택됨" defaultChecked />
      <Checkbox {...args} label="중간 상태" indeterminate />
      <Checkbox {...args} label="에러" error />
      <Checkbox {...args} label="비활성" disabled />
      <Checkbox {...args} label="비활성 + 선택" disabled defaultChecked />
    </div>
  ),
};

export const Sizes: Story = {
  render: (args) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
      <Checkbox {...args} size="l" label="Large" defaultChecked />
      <Checkbox {...args} size="m" label="Medium" defaultChecked />
      <Checkbox {...args} size="s" label="Small" defaultChecked />
    </div>
  ),
};
