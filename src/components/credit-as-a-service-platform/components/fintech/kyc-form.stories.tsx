import type { Meta, StoryObj } from '@storybook/react';

import { KYCForm } from './kyc-form';

const meta: Meta<typeof KYCForm> = {
  component: KYCForm,
};

export default meta;

type Story = StoryObj<typeof KYCForm>;

export const Default: Story = {
  args: {
    onSubmit: (data) => alert(JSON.stringify(data, null, 2)),
  },
};

export const WithInitialData: Story = {
  args: {
    initialData: {
      personalInfo: {
        firstName: 'John',
        lastName: 'Doe',
        dateOfBirth: '1990-01-01',
        phoneNumber: '+1234567890',
        email: 'john.doe@example.com',
        address: '123 Main St',
        city: 'Metropolis',
        state: 'CA',
        zipCode: '90210',
        country: 'USA',
      },
    },
    onSubmit: (data) => alert(JSON.stringify(data, null, 2)),
  },
};

export const Loading: Story = {
  args: {
    isLoading: true,
    onSubmit: (data) => alert(JSON.stringify(data, null, 2)),
  },
};
