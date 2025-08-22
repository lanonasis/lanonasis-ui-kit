import type { Meta, StoryObj } from '@storybook/react';

import { Toaster, useToast, ToastProvider } from './toaster';
import { Button } from './button';

const meta: Meta<typeof Toaster> = {
  component: Toaster,
  decorators: [
    (Story) => (
      <ToastProvider>
        <Story />
      </ToastProvider>
    ),
  ],
};

export default meta;

type Story = StoryObj<typeof Toaster>;

const ToastButton = () => {
  const { addToast } = useToast();

  return (
    <Button
      onClick={() =>
        addToast({
          title: 'Scheduled: Catch up',
          description: 'Friday, February 10, 2023 at 5:57 PM',
        })
      }
    >
      Show Toast
    </Button>
  );
};

export const Default: Story = {
  render: () => (
    <>
      <ToastButton />
      <Toaster />
    </>
  ),
};
