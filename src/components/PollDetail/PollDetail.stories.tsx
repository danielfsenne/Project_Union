import type { Meta, StoryObj } from "@storybook/react";
import { PollDetail } from "./PollDetail";

const basePoll = {
  id: "poll-1",
  title: "Qual é a melhor linguagem de programação para backend?",
  created_at: new Date().toISOString(),
  options: [
    { id: "1", poll_id: "poll-1", text: "TypeScript (Node.js)", votes: 42, created_at: "" },
    { id: "2", poll_id: "poll-1", text: "Python", votes: 30, created_at: "" },
    { id: "3", poll_id: "poll-1", text: "Go", votes: 18, created_at: "" },
    { id: "4", poll_id: "poll-1", text: "Rust", votes: 10, created_at: "" },
  ],
};

const meta: Meta<typeof PollDetail> = {
  title: "Components/PollDetail",
  component: PollDetail,
  parameters: { layout: "padded", backgrounds: { default: "dark" } },
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof PollDetail>;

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
