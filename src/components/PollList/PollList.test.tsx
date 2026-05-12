import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { PollList } from "./PollList";

vi.mock("@/hooks/usePolls", () => ({
  usePolls: vi.fn(() => ({
    polls: [],
    loading: false,
    error: null,
  })),
}));

import { usePolls } from "@/hooks/usePolls";
const mockUsePolls = vi.mocked(usePolls);

const mockPolls = [
  {
    id: "1",
    title: "Enquete 1",
    start_date: new Date(Date.now() - 86400000).toISOString(),
    end_date: new Date(Date.now() + 86400000).toISOString(),
    created_at: new Date().toISOString(),
    status: "ongoing" as const,
    options: [
      { id: "1", poll_id: "1", text: "A", votes: 5, created_at: "" },
      { id: "2", poll_id: "1", text: "B", votes: 3, created_at: "" },
      { id: "3", poll_id: "1", text: "C", votes: 2, created_at: "" },
    ],
  },
];

describe("PollList", () => {
  it("shows loading skeletons when loading", () => {
    mockUsePolls.mockReturnValue({ polls: [], loading: true, error: null, refetch: vi.fn() });
    render(<PollList />);
    const skeletons = document.querySelectorAll(".animate-pulse");
    expect(skeletons.length).toBeGreaterThan(0);
  });

  it("shows error message when error occurs", () => {
    mockUsePolls.mockReturnValue({ polls: [], loading: false, error: "Erro de rede", refetch: vi.fn() });
    render(<PollList />);
    expect(screen.getByText("Erro de rede")).toBeInTheDocument();
  });

  it("shows empty state when no polls", () => {
    mockUsePolls.mockReturnValue({ polls: [], loading: false, error: null, refetch: vi.fn() });
    render(<PollList />);
    expect(screen.getByText("Nenhuma enquete encontrada")).toBeInTheDocument();
  });

  it("renders poll cards when polls exist", () => {
    mockUsePolls.mockReturnValue({ polls: mockPolls, loading: false, error: null, refetch: vi.fn() });
    render(<PollList />);
    expect(screen.getByText("Enquete 1")).toBeInTheDocument();
  });

  it("renders status filter", () => {
    mockUsePolls.mockReturnValue({ polls: [], loading: false, error: null, refetch: vi.fn() });
    render(<PollList />);
    expect(screen.getByText("Todas")).toBeInTheDocument();
    expect(screen.getByText("Em andamento")).toBeInTheDocument();
  });
});
