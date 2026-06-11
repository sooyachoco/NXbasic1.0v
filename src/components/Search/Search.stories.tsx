import type { Meta, StoryObj } from '@storybook/react';
import { Search } from './Search';

const meta: Meta<typeof Search> = {
  title: 'Components/Search',
  component: Search,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  argTypes: {
    size: { control: 'inline-radio', options: ['l', 'm', 's'] },
    disabled: { control: 'boolean' },
  },
  args: { size: 'm', placeholder: '검색어를 입력하세요' },
  decorators: [(Story) => <div style={{ width: 320 }}><Story /></div>],
};
export default meta;

type Story = StoryObj<typeof Search>;

export const Playground: Story = {};

export const WithValue: Story = { args: { defaultValue: '넥슨' } };

export const Sizes: Story = {
  render: (args) => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <Search {...args} size="l" />
      <Search {...args} size="m" />
      <Search {...args} size="s" />
    </div>
  ),
};
