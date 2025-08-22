import type { Meta, StoryObj } from '@storybook/react';

import { PaymentSchedule } from './payment-schedule';

const meta: Meta<typeof PaymentSchedule> = {
  component: PaymentSchedule,
};

export default meta;

type Story = StoryObj<typeof PaymentSchedule>;

const defaultPayments = [
  {
    id: '1',
    dueDate: '2025-09-01',
    principalAmount: 200,
    interestAmount: 19.86,
    totalAmount: 219.86,
    status: 'paid' as const,
    paymentMethod: 'AutoPay',
  },
  {
    id: '2',
    dueDate: '2025-10-01',
    principalAmount: 200,
    interestAmount: 19.86,
    totalAmount: 219.86,
    status: 'pending' as const,
  },
  {
    id: '3',
    dueDate: '2025-11-01',
    principalAmount: 200,
    interestAmount: 19.86,
    totalAmount: 219.86,
    status: 'overdue' as const,
  },
  {
    id: '4',
    dueDate: '2025-12-01',
    principalAmount: 200,
    interestAmount: 19.86,
    totalAmount: 219.86,
    status: 'processing' as const,
  },
];

export const Default: Story = {
  args: {
    payments: defaultPayments,
  },
};

export const ShowMore: Story = {
  args: {
    payments: [...defaultPayments, ...defaultPayments],
    showUpcoming: 3,
  },
};
