import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { FeatureNavigation } from "./feature-navigation";
import { featureNavigationMock } from "./feature-navigation.mock";

const meta = {
  title: "Homepage/FeatureNavigation",
  component: FeatureNavigation,
  parameters: { layout: "fullscreen" },
  args: { data: featureNavigationMock },
} satisfies Meta<typeof FeatureNavigation>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const NarrowViewport: Story = {
  parameters: {
    viewport: { defaultViewport: "mobile1" },
  },
};

export const LongLabels: Story = {
  args: {
    data: {
      ...featureNavigationMock,
      items: featureNavigationMock.items.map((item) => ({
        ...item,
        label: `${item.label} guidance`,
      })),
    },
  },
};
