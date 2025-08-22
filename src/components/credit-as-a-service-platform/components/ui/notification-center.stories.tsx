import type { Meta, StoryObj } from '@storybook/react';
import { NotificationCenter } from './notification-center';
import { useNotifications } from '../../hooks/useNotifications';

const meta: Meta<typeof NotificationCenter> = {
  component: NotificationCenter,
  decorators: [
    (Story) => {
      const mockUseNotifications = () => ({
        isConnected: true,
        isConnecting: false,
        notifications: [
          {
            id: '1',
            type: 'loan_approved',
            title: 'Loan Approved',
            message: 'Your loan has been approved.',
            timestamp: Date.now(),
            priority: 'high',
            channel: 'loans',
          },
          {
            id: '2',
            type: 'payment_successful',
            title: 'Payment Successful',
            message: 'Your payment of $500 has been received.',
            timestamp: Date.now() - 60000,
            priority: 'medium',
            channel: 'payments',
          },
        ],
        connectionError: null,
        connect: () => {},
        disconnect: () => {},
        clearNotifications: () => {},
        markAsRead: () => {},
        stats: {
          totalNotifications: 2,
          unreadCount: 1,
          highPriorityCount: 1,
        },
      });

      (useNotifications as any) = mockUseNotifications;

      return <Story />;
    },
  ],
};

export default meta;

type Story = StoryObj<typeof NotificationCenter>;

export const Default: Story = {
  args: {},
};
