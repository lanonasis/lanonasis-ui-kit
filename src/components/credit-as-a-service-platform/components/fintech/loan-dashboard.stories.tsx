import type { Meta, StoryObj } from '@storybook/react';

import { LoanDashboard } from './loan-dashboard';

const meta: Meta<typeof LoanDashboard> = {
  component: LoanDashboard,
};

export default meta;

type Story = StoryObj<typeof LoanDashboard>;

const defaultLoan = {
  id: 'LOAN-12345',
  principalAmount: 5000,
  outstandingBalance: 2500,
  interestRate: 0.05,
  termMonths: 24,
  remainingPayments: 12,
  nextPaymentDate: '2025-09-01',
  nextPaymentAmount: 219.86,
  totalPaid: 2500,
  status: 'active' as const,
};

export const Active: Story = {
  args: {
    loan: defaultLoan,
  },
};

export const PaidOff: Story = {
  args: {
    loan: {
      ...defaultLoan,
      outstandingBalance: 0,
      remainingPayments: 0,
      totalPaid: 5000,
      status: 'paid',
    },
  },
};

export const Defaulted: Story = {
  args: {
    loan: {
      ...defaultLoan,
      status: 'defaulted',
    },
  },
};
