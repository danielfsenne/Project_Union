import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { VoteOption } from "./VoteOption";

const option = {
  id: "opt-1",
  poll_id: "poll-1",
  text: "TypeScript",
  votes: 30,
  created_at: "",
};

describe("VoteOption", () => {
  it("renders option text", () => {
    render(
      <VoteOption
        option={option}
        totalVotes={100}
        isActive
        isVoted={false}
        isSelected={false}
        onVote={vi.fn()}
      />
    );
    expect(screen.getByText("TypeScript")).toBeInTheDocument();
  });

  it("calls onVote when clicked and active", async () => {
    const onVote = vi.fn();
    render(
      <VoteOption
        option={option}
        totalVotes={100}
        isActive
        isVoted={false}
        isSelected={false}
        onVote={onVote}
      />
    );
    await userEvent.click(screen.getByRole("button"));
    expect(onVote).toHaveBeenCalledWith("opt-1");
  });

  it("does not call onVote when already voted", async () => {
    const onVote = vi.fn();
    render(
      <VoteOption
        option={option}
        totalVotes={100}
        isActive
        isVoted
        isSelected
        onVote={onVote}
      />
    );
    await userEvent.click(screen.getByRole("button"));
    expect(onVote).not.toHaveBeenCalled();
  });

  it("does not call onVote when not active", async () => {
    const onVote = vi.fn();
    render(
      <VoteOption
        option={option}
        totalVotes={100}
        isActive={false}
        isVoted={false}
        isSelected={false}
        onVote={onVote}
      />
    );
    await userEvent.click(screen.getByRole("button"));
    expect(onVote).not.toHaveBeenCalled();
  });

  it("shows percentage and vote count when voted", () => {
    render(
      <VoteOption
        option={option}
        totalVotes={100}
        isActive={false}
        isVoted
        isSelected
        onVote={vi.fn()}
      />
    );
    expect(screen.getByText("30%")).toBeInTheDocument();
    expect(screen.getByText("30 votos")).toBeInTheDocument();
  });

  it("hides percentage when not voted", () => {
    render(
      <VoteOption
        option={option}
        totalVotes={100}
        isActive
        isVoted={false}
        isSelected={false}
        onVote={vi.fn()}
      />
    );
    expect(screen.queryByText("30%")).not.toBeInTheDocument();
  });
});
