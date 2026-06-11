import type { Meta, StoryObj } from '@storybook/react';
import { Link } from './Link';

const meta: Meta<typeof Link> = {
  title: 'Components/Link',
  component: Link,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  argTypes: {
    semanticColor: { control: 'inline-radio', options: ['primary', 'secondary', 'danger'] },
    underlineType: { control: 'inline-radio', options: ['none', 'hover', 'always'] },
  },
  args: { children: '링크 텍스트', href: '#', semanticColor: 'primary', underlineType: 'hover' },
};
export default meta;

type Story = StoryObj<typeof Link>;

export const Playground: Story = {};

export const Colors: Story = {
  render: (args) => (
    <div style={{ display: 'flex', gap: 16 }}>
      <Link {...args} semanticColor="primary">Primary</Link>
      <Link {...args} semanticColor="secondary">Secondary</Link>
      <Link {...args} semanticColor="danger">Danger</Link>
    </div>
  ),
};

export const Underline: Story = {
  render: (args) => (
    <div style={{ display: 'flex', gap: 16 }}>
      <Link {...args} underlineType="none">none</Link>
      <Link {...args} underlineType="hover">hover</Link>
      <Link {...args} underlineType="always">always</Link>
    </div>
  ),
};
