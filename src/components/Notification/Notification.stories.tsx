import type { Meta, StoryObj } from '@storybook/react';
import { Notification } from './Notification';

const meta: Meta<typeof Notification> = {
  title: 'Components/Notification',
  component: Notification,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  argTypes: {
    status: { control: 'inline-radio', options: ['info', 'success', 'warning', 'error'] },
    showCloseButton: { control: 'boolean' },
  },
  args: {
    status: 'info',
    title: '알림 제목',
    children: '알림 내용 메시지가 여기에 표시됩니다.',
    showCloseButton: true,
  },
  decorators: [(Story) => <div style={{ width: 360 }}><Story /></div>],
};
export default meta;

type Story = StoryObj<typeof Notification>;

export const Playground: Story = {};

export const Statuses: Story = {
  render: (args) => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, width: 360 }}>
      <Notification {...args} status="info" title="정보" children="정보성 알림입니다." />
      <Notification {...args} status="success" title="성공" children="작업이 완료되었습니다." />
      <Notification {...args} status="warning" title="주의" children="확인이 필요한 항목이 있습니다." />
      <Notification {...args} status="error" title="오류" children="처리 중 문제가 발생했습니다." />
    </div>
  ),
};
