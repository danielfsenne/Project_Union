import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Badge } from "./Badge";

describe("Badge", () => {
  it("renders 'Não iniciado' for not_started", () => {
    render(<Badge status="not_started" />);
    expect(screen.getByText("Não iniciado")).toBeInTheDocument();
  });

  it("renders 'Em andamento' for ongoing", () => {
    render(<Badge status="ongoing" />);
    expect(screen.getByText("Em andamento")).toBeInTheDocument();
  });

  it("renders 'Finalizado' for finished", () => {
    render(<Badge status="finished" />);
    expect(screen.getByText("Finalizado")).toBeInTheDocument();
  });

  it("applies amber color for not_started", () => {
    const { container } = render(<Badge status="not_started" />);
    expect(container.firstChild).toHaveClass("text-amber-400");
  });

  it("applies emerald color for ongoing", () => {
    const { container } = render(<Badge status="ongoing" />);
    expect(container.firstChild).toHaveClass("text-emerald-400");
  });

  it("applies rose color for finished", () => {
    const { container } = render(<Badge status="finished" />);
    expect(container.firstChild).toHaveClass("text-rose-400");
  });
});
