import type { Meta, StoryObj } from '@storybook/react';
import { Pagination } from './Pagination';

const meta: Meta<typeof Pagination> = {
  title: 'Components/Pagination',
  component: Pagination,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  argTypes: {
    totalCount: { control: 'number' },
    pageSize: { control: 'number' },
    visiblePageRange: { control: 'number' },
  },
  args: { totalCount: 137, pageSize: 10, defaultActivePage: 1, visiblePageRange: 5 },
};
export default meta;

type Story = StoryObj<typeof Pagination>;

export const Playground: Story = {};

export const MiddlePage: Story = { args: { defaultActivePage: 7 } };

export const FewPages: Story = { args: { totalCount: 23, pageSize: 10 } };
