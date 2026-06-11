import type { Meta, StoryObj } from '@storybook/react';
import { Tag } from './Tag';

const meta: Meta<typeof Tag> = {
  title: 'Components/Tag',
  component: Tag,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  argTypes: {
    size: { control: 'inline-radio', options: ['l', 'm', 's'] },
    variant: { control: 'inline-radio', options: ['filled', 'outlined'] },
    semanticColor: { control: 'inline-radio', options: ['primary', 'secondary', 'success', 'danger'] },
    hasDelete: { control: 'boolean' },
    disabled: { control: 'boolean' },
  },
  args: { children: 'Tag', size: 'm', variant: 'filled', semanticColor: 'secondary' },
};
export default meta;

type Story = StoryObj<typeof Tag>;

export const Playground: Story = {};

export const Colors: Story = {
  render: (args) => (
    <div style={{ display: 'flex', gap: 8 }}>
      <Tag {...args} semanticColor="primary">Primary</Tag>
      <Tag {...args} semanticColor="secondary">Secondary</Tag>
      <Tag {...args} semanticColor="success">Success</Tag>
      <Tag {...args} semanticColor="danger">Danger</Tag>
    </div>
  ),
};

export const Deletable: Story = {
  args: { hasDelete: true },
  render: (args) => (
    <div style={{ display: 'flex', gap: 8 }}>
      <Tag {...args} semanticColor="primary">필터1</Tag>
      <Tag {...args} semanticColor="secondary">필터2</Tag>
      <Tag {...args} disabled>비활성</Tag>
    </div>
  ),
};
