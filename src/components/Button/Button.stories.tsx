import type { Meta, StoryObj } from '@storybook/react';
import { Button } from './Button';

const meta: Meta<typeof Button> = {
  title: 'Components/Button',
  component: Button,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  argTypes: {
    size: { control: 'inline-radio', options: ['l', 'm', 's', 'xs', 'xxs'] },
    variant: { control: 'inline-radio', options: ['filled', 'outlined', 'ghost'] },
    semanticColor: {
      control: 'inline-radio',
      options: ['primary', 'secondary', 'danger', 'success'],
    },
    loading: { control: 'boolean' },
    disabled: { control: 'boolean' },
  },
  args: {
    children: 'Button',
    size: 'm',
    variant: 'filled',
    semanticColor: 'primary',
  },
};
export default meta;

type Story = StoryObj<typeof Button>;

export const Playground: Story = {};

export const Variants: Story = {
  render: (args) => (
    <div style={{ display: 'flex', gap: 12 }}>
      <Button {...args} variant="filled">Filled</Button>
      <Button {...args} variant="outlined">Outlined</Button>
      <Button {...args} variant="ghost">Ghost</Button>
    </div>
  ),
};

export const SemanticColors: Story = {
  render: (args) => (
    <div style={{ display: 'flex', gap: 12 }}>
      <Button {...args} semanticColor="primary">Primary</Button>
      <Button {...args} semanticColor="secondary">Secondary</Button>
      <Button {...args} semanticColor="danger">Danger</Button>
      <Button {...args} semanticColor="success">Success</Button>
    </div>
  ),
};

export const Sizes: Story = {
  render: (args) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
      <Button {...args} size="l">Large</Button>
      <Button {...args} size="m">Medium</Button>
      <Button {...args} size="s">Small</Button>
      <Button {...args} size="xs">XSmall</Button>
      <Button {...args} size="xxs">XXSmall</Button>
    </div>
  ),
};

export const States: Story = {
  render: (args) => (
    <div style={{ display: 'flex', gap: 12 }}>
      <Button {...args}>Default</Button>
      <Button {...args} loading>Loading</Button>
      <Button {...args} disabled>Disabled</Button>
    </div>
  ),
};
