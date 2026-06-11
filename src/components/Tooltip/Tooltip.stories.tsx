import type { Meta, StoryObj } from '@storybook/react';
import { Tooltip } from './Tooltip';
import { Button } from '../Button/Button';

const meta: Meta<typeof Tooltip> = {
  title: 'Components/Tooltip',
  component: Tooltip,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  argTypes: {
    placement: { control: 'inline-radio', options: ['top', 'bottom', 'left', 'right'] },
    type: { control: 'inline-radio', options: ['default', 'box'] },
  },
  args: { contents: '툴팁 내용입니다', placement: 'top', type: 'default' },
};
export default meta;

type Story = StoryObj<typeof Tooltip>;

export const Playground: Story = {
  render: (args) => (
    <Tooltip {...args}>
      <Button>마우스를 올려보세요</Button>
    </Tooltip>
  ),
};

export const Placements: Story = {
  render: (args) => (
    <div style={{ display: 'flex', gap: 40, padding: 60 }}>
      {(['top', 'bottom', 'left', 'right'] as const).map((p) => (
        <Tooltip key={p} {...args} placement={p} contents={`placement: ${p}`}>
          <Button variant="outlined">{p}</Button>
        </Tooltip>
      ))}
    </div>
  ),
};

export const BoxType: Story = {
  args: {
    type: 'box',
    contents: '여러 줄을 표시할 수 있는 박스 타입 툴팁입니다. 긴 설명에 적합합니다.',
  },
  render: (args) => (
    <Tooltip {...args}>
      <Button>박스 툴팁</Button>
    </Tooltip>
  ),
};
