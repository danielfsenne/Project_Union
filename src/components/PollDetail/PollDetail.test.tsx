import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import { PollDetail } from "./PollDetail";

vi.mock("@/hooks/useVote", () => ({
  useVote: () => ({
    vote: vi.fn(),
    voting: false,
    votedOptionId: null,
    error: null,
  }),
}));

vi.mock("next/navigation", () => ({ useRouter: () => ({ back: vi.fn() }) }));

const basePoll = {
  id: "poll-1",
  title: "Melhor framework frontend?",
  created_at: new Date().toISOString(),
  options: [
    { id: "1", poll_id: "poll-1", text: "React", votes: 50, created_at: "" },
    { id: "2", poll_id: "poll-1", text: "Vue", votes: 30, created_at: "" },
    { id: "3", poll_id: "poll-1", text: "Angular", votes: 20, created_at: "" },
  ],
};

describe("PollDetail", () => {
  it("renders poll title", () => {
    render(
      <PollDetail
        poll={{ ...basePoll, start_date: new Date().toISOString(), end_date: new Date().toISOString(), status: "ongoing" }}
      />
    );
    expect(screen.getByText("Melhor framework frontend?")).toBeInTheDocument();
  });

  it("renders all options", () => {
    render(
      <PollDetail
        poll={{ ...basePoll, start_date: new Date().toISOString(), end_date: new Date().toISOString(), status: "ongoing" }}
      />
    );
    expect(screen.getByText("React")).toBeInTheDocument();
    expect(screen.getByText("Vue")).toBeInTheDocument();
    expect(screen.getByText("Angular")).toBeInTheDocument();
  });

  it("shows warning for not_started polls", () => {
    render(
      <PollDetail
        poll={{
          ...basePoll,
          start_date: new Date(Date.now() + 86400000).toISOString(),
          end_date: new Date(Date.now() + 86400000 * 7).toISOString(),
          status: "not_started",
        }}
      />
    );
    expect(screen.getByText(/ainda não foi iniciada/i)).toBeInTheDocument();
  });

  it("shows warning for finished polls", () => {
    render(
      <PollDetail
        poll={{
          ...basePoll,
          start_date: new Date(Date.now() - 86400000 * 7).toISOString(),
          end_date: new Date(Date.now() - 86400000).toISOString(),
          status: "finished",
        }}
      />
    );
    expect(screen.getByText(/foi encerrada/i)).toBeInTheDocument();
  });

  it("shows live indicator for ongoing polls", () => {
    render(
      <PollDetail
        poll={{ ...basePoll, start_date: new Date().toISOString(), end_date: new Date().toISOString(), status: "ongoing" }}
      />
    );
    expect(screen.getByText("Ao vivo")).toBeInTheDocument();
  });

  it("shows total votes", () => {
    render(
      <PollDetail
        poll={{ ...basePoll, start_date: new Date().toISOString(), end_date: new Date().toISOString(), status: "ongoing" }}
      />
    );
    expect(screen.getByText("100 votos totais")).toBeInTheDocument();
  });
});
