import type { Meta, StoryObj } from '@storybook/react';
import { Rocket } from 'lucide-react';

import { DisplayCards } from './display-cards';

const meta: Meta<typeof DisplayCards> = {
  component: DisplayCards,
};

export default meta;

type Story = StoryObj<typeof DisplayCards>;

export const Default: Story = {
  args: {
    cards: [
      {
        title: 'Card 1',
        description: 'This is the first card.',
        date: '2023-01-01',
        icon: Rocket,
      },
      {
        title: 'Card 2',
        description: 'This is the second card.',
        date: '2023-01-02',
        icon: Rocket,
      },
      {
        title: 'Card 3',
        description: 'This is the third card.',
        date: '2023-01-03',
        icon: Rocket,
      },
    ],
  },
};
