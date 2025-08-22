import type { Meta, StoryObj } from '@storybook/react';

import { StatsDashboard, defaultFintechStats } from './stats-dashboard';

const meta: Meta<typeof StatsDashboard> = {
  component: StatsDashboard,
};

export default meta;

type Story = StoryObj<typeof StatsDashboard>;

export const Default: Story = {
  args: {
    stats: defaultFintechStats,
  },
};

export const TwoColumns: Story = {
  args: {
    stats: defaultFintechStats,
    columns: 2,
  },
};

export const ThreeColumns: Story = {
  args: {
    stats: defaultFintechStats,
    columns: 3,
  },
};
