import type { Meta, StoryObj } from '@storybook/react';

import { StatsCards } from './stats-cards';

const meta: Meta<typeof StatsCards> = {
  component: StatsCards,
};

export default meta;

type Story = StoryObj<typeof StatsCards>;

const defaultData = [
  {
    name: 'Total Revenue',
    value: 45231.89,
    change: 0.12,
    changeType: 'positive' as const,
    format: 'currency' as const,
  },
  {
    name: 'Subscriptions',
    value: 2350,
    change: 0.1,
    changeType: 'positive' as const,
    format: 'number' as const,
  },
  {
    name: 'Sales',
    value: 12234,
    change: -0.05,
    changeType: 'negative' as const,
    format: 'number' as const,
  },
  {
    name: 'Active Now',
    value: 573,
    change: 0.2,
    changeType: 'positive' as const,
    format: 'number' as const,
  },
];

export const Default: Story = {
  args: {
    data: defaultData,
  },
};
