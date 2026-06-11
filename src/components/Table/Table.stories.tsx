import type { Meta, StoryObj } from '@storybook/react';
import { Table } from './Table';
import { Badge } from '../Badge/Badge';

const headData = [
  { key: 'id', children: 'ID', width: 80 },
  { key: 'name', children: '이름', isSortable: true },
  { key: 'role', children: '역할', isSortable: true },
  { key: 'status', children: '상태' },
];

const bodyData = [
  { id: '1', name: '김넥슨', role: '디자이너', status: '활성' },
  { id: '2', name: '이메이플', role: '개발자', status: '활성' },
  { id: '3', name: '박던파', role: 'PM', status: '대기' },
];

const meta: Meta<typeof Table> = {
  title: 'Components/Table',
  component: Table,
  parameters: { layout: 'padded' },
  tags: ['autodocs'],
  argTypes: {
    align: { control: 'inline-radio', options: ['start', 'center', 'end'] },
    hasOrder: { control: 'boolean' },
  },
  args: { headData, bodyData, align: 'start', hasOrder: true },
};
export default meta;

type Story = StoryObj<typeof Table>;

export const Playground: Story = {};

export const WithStatusBadge: Story = {
  args: {
    render: (row, key) => {
      if (key === 'status') {
        return (
          <Badge pastelColor={row.status === '활성' ? 'green' : 'grayblue'} size="s">
            {row.status}
          </Badge>
        );
      }
      return row[key];
    },
  },
};

export const Empty: Story = {
  args: { bodyData: [], emptyContent: '표시할 데이터가 없습니다.' },
};
