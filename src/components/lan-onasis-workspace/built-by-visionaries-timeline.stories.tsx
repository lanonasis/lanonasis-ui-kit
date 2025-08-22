import type { Meta, StoryObj } from '@storybook/react';

import { BuiltByVisionariesTimeline } from './built-by-visionaries-timeline';

const meta: Meta<typeof BuiltByVisionariesTimeline> = {
  component: BuiltByVisionariesTimeline,
};

export default meta;

type Story = StoryObj<typeof BuiltByVisionariesTimeline>;

export const Default: Story = {
  args: {},
};
