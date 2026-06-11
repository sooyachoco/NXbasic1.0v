import type { Meta, StoryObj } from '@storybook/react';
import { Tab } from './Tab';

const items = [
  { value: 'tab1', label: '전체' },
  { value: 'tab2', label: '진행중' },
  { value: 'tab3', label: '완료' },
  { value: 'tab4', label: '보관 (비활성)', disabled: true },
];

const contents = [
  { value: 'tab1', children: '전체 목록 컨텐츠' },
  { value: 'tab2', children: '진행중 컨텐츠' },
  { value: 'tab3', children: '완료 컨텐츠' },
];

const meta: Meta<typeof Tab> = {
  title: 'Components/Tab',
  component: Tab,
  parameters: { layout: 'padded' },
  tags: ['autodocs'],
  argTypes: {
    tabType: { control: 'inline-radio', options: ['text', 'underline', 'box', 'fill', 'fill-justify'] },
    size: { control: 'inline-radio', options: ['s', 'm', 'xs'] },
  },
  args: { items, contents, tabType: 'underline', size: 'm' },
};
export default meta;

type Story = StoryObj<typeof Tab>;

export const Playground: Story = {};

export const Types: Story = {
  render: (args) => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
      {(['text', 'underline', 'box', 'fill', 'fill-justify'] as const).map((t) => (
        <div key={t}>
          <p style={{ margin: '0 0 8px', fontSize: 12, color: '#747A86' }}>{t}</p>
          <Tab {...args} tabType={t} contents={undefined} />
        </div>
      ))}
    </div>
  ),
};
