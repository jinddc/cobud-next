import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Container } from "./container";
const meta = {
  title: "UI/Container",
  component: Container,
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof Container>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {
  args: {
    children: (
      <div className="rounded-xl bg-[var(--background-surface)] p-8">
        Container content
      </div>
    ),
  },
};
