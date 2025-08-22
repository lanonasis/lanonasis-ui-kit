import type { Meta, StoryObj } from '@storybook/react';

import { GlareCard } from './glare-card';

const meta: Meta<typeof GlareCard> = {
  component: GlareCard,
};

export default meta;

type Story = StoryObj<typeof GlareCard>;

export const Default: Story = {
  args: {
    children: <div style={{ padding: '2rem' }}>Hover over me</div>,
  },
};
