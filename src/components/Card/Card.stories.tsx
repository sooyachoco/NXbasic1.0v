import type { Meta, StoryObj } from '@storybook/react';
import { Card } from './Card';
import { Badge } from '../Badge/Badge';
import { Button } from '../Button/Button';

const meta: Meta<typeof Card> = {
  title: 'Components/Card',
  component: Card,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  argTypes: {
    variant: { control: 'inline-radio', options: ['filled', 'outlined'] },
    width: { control: 'number' },
  },
  args: { variant: 'outlined', width: 280 },
};
export default meta;

type Story = StoryObj<typeof Card>;

export const Playground: Story = {
  args: {
    image: { imageRatio: '16:9' },
    body: {
      title: '카드 제목',
      description: '카드에 대한 설명 텍스트입니다. 두 줄 정도의 요약 내용을 담습니다.',
      footer: <Badge pastelColor="blue">NEW</Badge>,
    },
  },
};

export const WithAction: Story = {
  args: {
    image: { imageRatio: '4:3' },
    body: {
      title: '이벤트 안내',
      description: '신규 이벤트가 시작되었습니다. 지금 참여해 보세요.',
      footer: <Button size="s">자세히 보기</Button>,
    },
  },
};

export const CardList: Story = {
  render: (args) => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 240px)', gap: 16 }}>
      {[1, 2, 3].map((n) => (
        <Card
          {...args}
          key={n}
          width={240}
          image={{ imageRatio: '16:9' }}
          body={{ title: `아이템 ${n}`, description: '카드 리스트 예시 항목입니다.' }}
          onClick={() => {}}
        />
      ))}
    </div>
  ),
};
