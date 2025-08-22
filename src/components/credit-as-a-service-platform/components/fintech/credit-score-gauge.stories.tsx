import type { Meta, StoryObj } from '@storybook/react';

import { CreditScoreGauge } from './credit-score-gauge';

const meta: Meta<typeof CreditScoreGauge> = {
  component: CreditScoreGauge,
  argTypes: {
    score: {
      control: { type: 'range', min: 300, max: 850 },
    },
    size: {
      control: { type: 'select' },
      options: ['sm', 'md', 'lg'],
    },
  },
};

export default meta;

type Story = StoryObj<typeof CreditScoreGauge>;

export const Excellent: Story = {
  args: {
    score: 800,
  },
};

export const Good: Story = {
  args: {
    score: 700,
  },
};

export const Fair: Story = {
  args: {
    score: 600,
  },
};

export const Poor: Story = {
  args: {
    score: 500,
  },
};
