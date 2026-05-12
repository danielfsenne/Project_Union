import type { Meta, StoryObj } from "@storybook/react";
import { VoteOption } from "./VoteOption";

const option = {
  id: "1",
  poll_id: "poll-1",
  text: "TypeScript",
  votes: 42,
  created_at: "",
};

const meta: Meta<typeof VoteOption> = {
  title: "Components/VoteOption",
  component: VoteOption,
  parameters: { layout: "padded", backgrounds: { default: "dark" } },
  tags: ["autodocs"],
  args: { option, totalVotes: 100, onVote: () => {} },
};

export default meta;
type Story = StoryObj<typeof VoteOption>;

export const ActiveNotVoted: Story = {
  args: { isActive: true, isVoted: false, isSelected: false },
};

export const ActiveAndSelected: Story = {
  args: { isActive: false, isVoted: true, isSelected: true },
};

export const WithResults: Story = {
  args: { isActive: false, isVoted: true, isSelected: false },
};

export const Inactive: Story = {
  args: { isActive: false, isVoted: false, isSelected: false },
};
