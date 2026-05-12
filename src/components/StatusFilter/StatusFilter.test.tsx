import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { StatusFilter } from "./StatusFilter";

describe("StatusFilter", () => {
  it("renders all filter options", () => {
    render(<StatusFilter value="all" onChange={vi.fn()} />);
    expect(screen.getByText("Todas")).toBeInTheDocument();
    expect(screen.getByText("Não iniciadas")).toBeInTheDocument();
    expect(screen.getByText("Em andamento")).toBeInTheDocument();
    expect(screen.getByText("Finalizadas")).toBeInTheDocument();
  });

  it("marks the active filter as pressed", () => {
    render(<StatusFilter value="ongoing" onChange={vi.fn()} />);
    expect(screen.getByText("Em andamento")).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByText("Todas")).toHaveAttribute("aria-pressed", "false");
  });

  it("calls onChange with correct value when clicking a filter", async () => {
    const onChange = vi.fn();
    render(<StatusFilter value="all" onChange={onChange} />);
    await userEvent.click(screen.getByText("Finalizadas"));
    expect(onChange).toHaveBeenCalledWith("finished");
  });

  it("calls onChange with 'all' when clicking Todas", async () => {
    const onChange = vi.fn();
    render(<StatusFilter value="finished" onChange={onChange} />);
    await userEvent.click(screen.getByText("Todas"));
    expect(onChange).toHaveBeenCalledWith("all");
  });
});
