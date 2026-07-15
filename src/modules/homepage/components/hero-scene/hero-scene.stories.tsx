import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { HeroScene } from "./hero-scene";
import { heroSceneMock } from "./hero-scene.mock";
const meta = {
  title: "Homepage/HeroScene",
  component: HeroScene,
  parameters: { layout: "fullscreen" },
  args: { data: heroSceneMock },
} satisfies Meta<typeof HeroScene>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const WithoutSecondaryAction: Story = {
  args: { data: { ...heroSceneMock, secondaryAction: undefined } },
};
export const LongContent: Story = {
  args: {
    data: {
      ...heroSceneMock,
      title:
        "A deliberately longer product message that verifies responsive wrapping and stable section composition.",
    },
  },
};
