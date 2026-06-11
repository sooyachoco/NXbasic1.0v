import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Dialog } from './Dialog';
import { Button } from '../Button/Button';

const meta: Meta<typeof Dialog> = {
  title: 'Components/Dialog',
  component: Dialog,
  parameters: { layout: 'fullscreen' },
  tags: ['autodocs'],
  argTypes: {
    size: { control: 'inline-radio', options: ['s', 'm', 'l'] },
    position: { control: 'inline-radio', options: ['center', 'top', 'bottom'] },
  },
  args: { size: 'm', position: 'center' },
};
export default meta;

type Story = StoryObj<typeof Dialog>;

export const Playground: Story = {
  render: (args) => {
    const [open, setOpen] = useState(false);
    return (
      <div style={{ padding: 40 }}>
        <Button onClick={() => setOpen(true)}>다이얼로그 열기</Button>
        <Dialog
          {...args}
          open={open}
          onClose={() => setOpen(false)}
          header={{
            mainTitle: '변경사항을 저장할까요?',
            description: '저장하지 않은 변경사항은 사라집니다.',
            showCloseButton: true,
          }}
          footer={{
            secondaryButton: { label: '취소', onClick: () => setOpen(false) },
            primaryButton: { label: '저장', onClick: () => setOpen(false) },
          }}
        >
          본문 영역입니다. 다이얼로그의 내용을 여기에 배치합니다.
        </Dialog>
      </div>
    );
  },
};

export const FullWidthButtons: Story = {
  render: (args) => {
    const [open, setOpen] = useState(true);
    return (
      <div style={{ padding: 40 }}>
        <Button onClick={() => setOpen(true)}>열기</Button>
        <Dialog
          {...args}
          open={open}
          onClose={() => setOpen(false)}
          header={{ mainTitle: '삭제 확인', showCloseButton: true }}
          footer={{
            buttonFit: 'full',
            secondaryButton: { label: '취소', onClick: () => setOpen(false) },
            primaryButton: { label: '삭제', semanticColor: 'danger', onClick: () => setOpen(false) },
          }}
        >
          정말 삭제하시겠어요? 이 작업은 되돌릴 수 없습니다.
        </Dialog>
      </div>
    );
  },
};
