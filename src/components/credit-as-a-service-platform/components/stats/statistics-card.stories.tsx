import type { Meta, StoryObj } from '@storybook/react';

import { StatisticsCard } from './statistics-card';

const meta: Meta<typeof StatisticsCard> = {
  component: StatisticsCard,
};

export default meta;

type Story = StoryObj<typeof StatisticsCard>;

const defaultStats = [
  {
    title: 'Total Revenue',
    value: 45231.89,
    delta: 22,
    lastMonth: 37075.32,
    positive: true,
    prefix: '$',
    suffix: '',
    bg: 'bg-blue-500',
  },
  {
    title: 'Subscriptions',
    value: 2350,
    delta: 180.1,
    lastMonth: 839,
    positive: true,
    prefix: '+',
    suffix: '',
    bg: 'bg-green-500',
  },
  {
    title: 'Sales',
    value: 12234,
    delta: 19,
    lastMonth: 10279,
    positive: true,
    prefix: '+',
    suffix: '',
    bg: 'bg-yellow-500',
  },
  {
    title: 'Active Now',
    value: 573,
    delta: 201,
    lastMonth: 372,
    positive: true,
    prefix: '+',
    suffix: '',
    bg: 'bg-red-500',
  },
];

export const Default: Story = {
  args: {
    stats: defaultStats,
  },
};

export const WithActions: Story = {
  args: {
    stats: defaultStats,
    showActions: true,
  },
};
