import type { Meta, StoryObj } from '@storybook/react';

import FloatingChat from './FloatingChat';

const meta: Meta<typeof FloatingChat> = {
  component: FloatingChat,
};

export default meta;

type Story = StoryObj<typeof FloatingChat>;

export const Default: Story = {
  args: {},
};
