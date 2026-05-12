import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { PollCard } from "./PollCard";

const mockPoll = {
  id: "1",
  title: "Qual a melhor linguagem?",
  start_date: new Date(Date.now() - 86400000).toISOString(),
  end_date: new Date(Date.now() + 86400000).toISOString(),
  created_at: new Date().toISOString(),
  status: "ongoing" as const,
  options: [
    { id: "1", poll_id: "1", text: "TypeScript", votes: 10, created_at: "" },
    { id: "2", poll_id: "1", text: "Python", votes: 5, created_at: "" },
    { id: "3", poll_id: "1", text: "Go", votes: 3, created_at: "" },
  ],
};

describe("PollCard", () => {
  it("renders poll title", () => {
    render(<PollCard poll={mockPoll} />);
    expect(screen.getByText("Qual a melhor linguagem?")).toBeInTheDocument();
  });

  it("renders status badge", () => {
    render(<PollCard poll={mockPoll} />);
    expect(screen.getByText("Em andamento")).toBeInTheDocument();
  });

  it("renders correct number of options", () => {
    render(<PollCard poll={mockPoll} />);
    expect(screen.getByText("3 opções")).toBeInTheDocument();
  });

  it("renders total votes", () => {
    render(<PollCard poll={mockPoll} />);
    expect(screen.getByText("18 votos")).toBeInTheDocument();
  });

  it("links to poll detail page", () => {
    render(<PollCard poll={mockPoll} />);
    expect(screen.getByRole("link")).toHaveAttribute("href", "/polls/1");
  });

  it("renders singular vote text when 1 vote", () => {
    const singleVotePoll = {
      ...mockPoll,
      options: [
        { id: "1", poll_id: "1", text: "Op1", votes: 1, created_at: "" },
        { id: "2", poll_id: "1", text: "Op2", votes: 0, created_at: "" },
        { id: "3", poll_id: "1", text: "Op3", votes: 0, created_at: "" },
      ],
    };
    render(<PollCard poll={singleVotePoll} />);
    expect(screen.getByText("1 voto")).toBeInTheDocument();
  });
});
