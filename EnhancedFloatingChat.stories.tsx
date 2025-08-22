import type { Meta, StoryObj } from '@storybook/react';

import EnhancedFloatingChat from './EnhancedFloatingChat';

const meta: Meta<typeof EnhancedFloatingChat> = {
  component: EnhancedFloatingChat,
};

export default meta;

type Story = StoryObj<typeof EnhancedFloatingChat>;

export const Default: Story = {
  args: {
    userStats: {
      totalPoints: 100,
      currentLevel: {
        level: 1,
        name: 'Explorer',
        minPoints: 0,
        maxPoints: 99,
        color: 'from-gray-400 to-gray-500',
        icon: '🌱',
        perks: ['Basic chat features']
      },
      badges: [],
      achievements: [],
      streak: 0,
      totalBookings: 0,
      totalReviews: 0,
      favoriteCategory: 'general'
    },
  },
};
