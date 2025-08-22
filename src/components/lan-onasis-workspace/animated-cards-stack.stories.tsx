import type { Meta, StoryObj } from '@storybook/react';

import { CardTransformed, CardsContainer, ContainerScroll } from './animated-cards-stack';

const meta: Meta<typeof CardTransformed> = {
  component: CardTransformed,
  decorators: [
    (Story) => (
      <ContainerScroll>
        <CardsContainer>
          <Story />
        </CardsContainer>
      </ContainerScroll>
    ),
  ],
};

export default meta;

type Story = StoryObj<typeof CardTransformed>;

export const Default: Story = {
  args: {
    index: 0,
    arrayLength: 1,
    children: <div>Card Content</div>,
  },
};
