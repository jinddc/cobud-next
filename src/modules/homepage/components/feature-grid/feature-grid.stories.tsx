import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { FeatureGrid } from "./feature-grid";
import { featureGridMock } from "./feature-grid.mock";
const meta = {
  title: "Homepage/FeatureGrid",
  component: FeatureGrid,
  parameters: { layout: "fullscreen" },
  args: { data: featureGridMock },
} satisfies Meta<typeof FeatureGrid>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const SingleItem: Story = {
  args: { data: { ...featureGridMock, items: featureGridMock.items.slice(0, 1) } },
};
