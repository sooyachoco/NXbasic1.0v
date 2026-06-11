import type { Meta, StoryObj } from '@storybook/react';
import { Dropdown } from './Dropdown';

const items = [
  { value: 'option1', title: '옵션 1' },
  { value: 'option2', title: '옵션 2' },
  { value: 'option3', title: '옵션 3 (비활성)', disabled: true },
  { value: 'option4', title: '옵션 4' },
];

const meta: Meta<typeof Dropdown> = {
  title: 'Components/Dropdown',
  component: Dropdown,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  argTypes: {
    size: { control: 'inline-radio', options: ['l', 'm', 's', 'xs'] },
    variant: { control: 'inline-radio', options: ['outlined', 'ghost'] },
    error: { control: 'boolean' },
    disabled: { control: 'boolean' },
  },
  args: { items, size: 'm', variant: 'outlined', placeholder: '선택하세요' },
  decorators: [(Story) => <div style={{ width: 240, minHeight: 280 }}><Story /></div>],
};
export default meta;

type Story = StoryObj<typeof Dropdown>;

export const Playground: Story = {};

export const Selected: Story = { args: { defaultValue: 'option2' } };

export const Error: Story = {
  args: { error: true, helperText: '필수 선택 항목입니다.' },
};
