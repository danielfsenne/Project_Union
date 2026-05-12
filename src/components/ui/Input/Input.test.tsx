import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Input } from "./Input";

describe("Input", () => {
  it("renders with label", () => {
    render(<Input label="Título" placeholder="Digite..." />);
    expect(screen.getByLabelText("Título")).toBeInTheDocument();
  });

  it("shows error message", () => {
    render(<Input label="Campo" error="Campo obrigatório" />);
    expect(screen.getByText("Campo obrigatório")).toBeInTheDocument();
    expect(screen.getByRole("textbox")).toHaveClass("border-rose-500");
  });

  it("shows hint when no error", () => {
    render(<Input label="Campo" hint="Dica útil" />);
    expect(screen.getByText("Dica útil")).toBeInTheDocument();
  });

  it("does not show hint when error exists", () => {
    render(<Input label="Campo" error="Erro" hint="Dica" />);
    expect(screen.queryByText("Dica")).not.toBeInTheDocument();
    expect(screen.getByText("Erro")).toBeInTheDocument();
  });

  it("is disabled when disabled prop is true", () => {
    render(<Input label="Campo" disabled />);
    expect(screen.getByRole("textbox")).toBeDisabled();
  });
});
