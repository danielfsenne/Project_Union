import type { Meta, StoryObj } from "@storybook/react";
import { PollCard } from "./PollCard";

const basePoll = {
  id: "1",
  title: "Qual é a melhor linguagem de programação?",
  created_at: new Date().toISOString(),
  options: [
    { id: "1", poll_id: "1", text: "TypeScript", votes: 42, created_at: "" },
    { id: "2", poll_id: "1", text: "Python", votes: 30, created_at: "" },
    { id: "3", poll_id: "1", text: "Rust", votes: 18, created_at: "" },
  ],
};

const meta: Meta<typeof PollCard> = {
  title: "Components/PollCard",
  component: PollCard,
  parameters: {
    layout: "padded",
    backgrounds: { default: "dark" },
  },
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof PollCard>;

export const NotStarted: Story = {
  args: {
    poll: {
      ...basePoll,
      start_date: new Date(Date.now() + 86400000 * 2).toISOString(),
      end_date: new Date(Date.now() + 86400000 * 7).toISOString(),
      status: "not_started",
    },
  },
};

export const Ongoing: Story = {
  args: {
    poll: {
      ...basePoll,
      start_date: new Date(Date.now() - 86400000).toISOString(),
      end_date: new Date(Date.now() + 86400000 * 5).toISOString(),
      status: "ongoing",
    },
  },
};

export const Finished: Story = {
  args: {
    poll: {
      ...basePoll,
      start_date: new Date(Date.now() - 86400000 * 10).toISOString(),
      end_date: new Date(Date.now() - 86400000).toISOString(),
      status: "finished",
    },
  },
};
