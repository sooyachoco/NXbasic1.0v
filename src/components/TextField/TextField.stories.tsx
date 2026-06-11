import type { Meta, StoryObj } from '@storybook/react';
import { TextField } from './TextField';

const meta: Meta<typeof TextField> = {
  title: 'Components/TextField',
  component: TextField,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  argTypes: {
    size: { control: 'inline-radio', options: ['l', 'm', 's'] },
    error: { control: 'boolean' },
    disabled: { control: 'boolean' },
  },
  args: { placeholder: '입력하세요', size: 'm' },
  decorators: [(Story) => <div style={{ width: 280 }}><Story /></div>],
};
export default meta;

type Story = StoryObj<typeof TextField>;

export const Playground: Story = {};

export const WithHelper: Story = {
  args: { helperText: '도움말 텍스트입니다.', defaultValue: '입력 값' },
};

export const Error: Story = {
  args: { error: true, helperText: '올바른 값을 입력하세요.', defaultValue: 'invalid' },
};

export const WithAffix: Story = {
  args: { prefix: '₩', suffix: 'KRW', defaultValue: '10,000' },
};

export const Sizes: Story = {
  render: (args) => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <TextField {...args} size="l" placeholder="Large" />
      <TextField {...args} size="m" placeholder="Medium" />
      <TextField {...args} size="s" placeholder="Small" />
    </div>
  ),
};
