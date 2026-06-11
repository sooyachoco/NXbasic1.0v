import type { Meta, StoryObj } from '@storybook/react';
import { Badge, type BadgePastelColor } from './Badge';

const meta: Meta<typeof Badge> = {
  title: 'Components/Badge',
  component: Badge,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  argTypes: {
    size: { control: 'inline-radio', options: ['l', 'm', 's', 'xs'] },
    variant: { control: 'inline-radio', options: ['filled', 'outlined'] },
    shape: { control: 'inline-radio', options: ['round', 'square'] },
    pastelColor: {
      control: 'select',
      options: ['blue', 'cyan', 'teal', 'green', 'yellow', 'orange', 'red', 'pink', 'purple', 'grayblue'],
    },
  },
  args: { children: 'Badge', size: 'm', variant: 'filled', shape: 'round', pastelColor: 'blue' },
};
export default meta;

type Story = StoryObj<typeof Badge>;

export const Playground: Story = {};

const palette: BadgePastelColor[] = ['blue', 'cyan', 'teal', 'green', 'yellow', 'orange', 'red', 'pink', 'purple', 'grayblue'];

export const Colors: Story = {
  render: (args) => (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, maxWidth: 420 }}>
      {palette.map((c) => (
        <Badge key={c} {...args} pastelColor={c}>{c}</Badge>
      ))}
    </div>
  ),
};

export const Variants: Story = {
  render: (args) => (
    <div style={{ display: 'flex', gap: 8 }}>
      <Badge {...args} variant="filled">Filled</Badge>
      <Badge {...args} variant="outlined">Outlined</Badge>
    </div>
  ),
};

export const Sizes: Story = {
  render: (args) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
      <Badge {...args} size="l">Large</Badge>
      <Badge {...args} size="m">Medium</Badge>
      <Badge {...args} size="s">Small</Badge>
      <Badge {...args} size="xs">XSmall</Badge>
    </div>
  ),
};
