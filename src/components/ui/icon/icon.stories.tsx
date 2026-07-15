import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { ArrowRight, Bell, CircleUserRound, Search } from "lucide-react";

import { Button } from "../button";
import { Icon } from "./icon";
import { SpriteIcon } from "./sprite-icon";

const meta = {
  title: "UI/Icon",
  component: Icon,
  parameters: {
    layout: "centered",
  },
  args: {
    source: Search,
    size: "md",
  },
} satisfies Meta<typeof Icon>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const SemanticSizes: Story = {
  render: () => (
    <div className="flex items-end gap-6">
      {(["sm", "md", "lg"] as const).map((size) => (
        <div key={size} className="grid justify-items-center gap-2 text-sm">
          <Icon source={Search} size={size} />
          <span>{size}</span>
        </div>
      ))}
    </div>
  ),
};

export const LibraryCatalog: Story = {
  render: () => (
    <div className="grid grid-cols-4 gap-8 text-[var(--foreground-muted)]">
      <Icon source={Search} label="Search" decorative={false} />
      <Icon source={Bell} label="Notifications" decorative={false} />
      <Icon source={CircleUserRound} label="Account" decorative={false} />
      <Icon source={ArrowRight} label="Continue" decorative={false} />
    </div>
  ),
};

export const SpriteSource: Story = {
  render: () => (
    <div className="flex gap-6">
      <SpriteIcon name="sparkle" label="Sparkle" decorative={false} />
      <SpriteIcon name="check" label="Complete" decorative={false} />
    </div>
  ),
};

export const ButtonAlignment: Story = {
  render: () => (
    <Button>
      Continue
      <Icon source={ArrowRight} size="sm" className="ml-2" />
    </Button>
  ),
};
