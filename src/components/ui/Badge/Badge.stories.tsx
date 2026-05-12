import type { Meta, StoryObj } from "@storybook/react";
import { Badge } from "./Badge";

const meta: Meta<typeof Badge> = {
  title: "UI/Badge",
  component: Badge,
  parameters: { layout: "centered", backgrounds: { default: "dark" } },
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof Badge>;

export const NotStarted: Story = {
  args: { status: "not_started" },
};

export const Ongoing: Story = {
  args: { status: "ongoing" },
};

export const Finished: Story = {
  args: { status: "finished" },
};
