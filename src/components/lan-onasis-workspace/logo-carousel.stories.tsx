import type { Meta, StoryObj } from '@storybook/react';

import { LogoCarousel } from './logo-carousel';

const meta: Meta<typeof LogoCarousel> = {
  component: LogoCarousel,
};

export default meta;

type Story = StoryObj<typeof LogoCarousel>;

export const Default: Story = {
  args: {
    logos: [
      { src: 'https://via.placeholder.com/150x50?text=Logo+1', alt: 'Logo 1' },
      { src: 'https://via.placeholder.com/150x50?text=Logo+2', alt: 'Logo 2' },
      { src: 'https://via.placeholder.com/150x50?text=Logo+3', alt: 'Logo 3' },
      { src: 'https://via.placeholder.com/150x50?text=Logo+4', alt: 'Logo 4' },
      { src: 'https://via.placeholder.com/150x50?text=Logo+5', alt: 'Logo 5' },
      { src: 'https://via.placeholder.com/150x50?text=Logo+6', alt: 'Logo 6' },
    ],
  },
};
