import type { Meta, StoryObj } from '@storybook/react';

import { TransactionList } from './transaction-list';

const meta: Meta<typeof TransactionList> = {
  component: TransactionList,
};

export default meta;

type Story = StoryObj<typeof TransactionList>;

const defaultTransactions = [
  {
    id: '1',
    type: 'debit' as const,
    amount: 50.0,
    description: 'Coffee Shop',
    timestamp: '2025-08-20T10:00:00Z',
    status: 'completed' as const,
    category: 'Food & Drink',
  },
  {
    id: '2',
    type: 'credit' as const,
    amount: 1000.0,
    description: 'Paycheck',
    timestamp: '2025-08-20T09:00:00Z',
    status: 'completed' as const,
    category: 'Income',
  },
  {
    id: '3',
    type: 'debit' as const,
    amount: 25.0,
    description: 'Movie Tickets',
    timestamp: '2025-08-19T20:00:00Z',
    status: 'pending' as const,
    category: 'Entertainment',
  },
  {
    id: '4',
    type: 'debit' as const,
    amount: 150.0,
    description: 'Online Shopping',
    timestamp: '2025-08-19T15:00:00Z',
    status: 'failed' as const,
    category: 'Shopping',
  },
];

export const Default: Story = {
  args: {
    transactions: defaultTransactions,
  },
};

export const WithFilters: Story = {
  args: {
    transactions: defaultTransactions,
    showFilters: true,
  },
};

export const WithMaxItems: Story = {
  args: {
    transactions: defaultTransactions,
    maxItems: 2,
  },
};

export const Empty: Story = {
  args: {
    transactions: [],
  },
};
