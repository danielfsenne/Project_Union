import { describe, it, expect, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { PollForm } from "./PollForm";

describe("PollForm", () => {
  it("renders all form fields", () => {
    render(<PollForm onSubmit={vi.fn()} />);
    expect(screen.getByLabelText(/título da enquete/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/data de início/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/data de término/i)).toBeInTheDocument();
    expect(screen.getAllByPlaceholderText(/opção/i)).toHaveLength(3);
  });

  it("shows validation error for empty title", async () => {
    render(<PollForm onSubmit={vi.fn()} />);
    await userEvent.click(screen.getByRole("button", { name: /criar enquete/i }));
    await waitFor(() => {
      expect(screen.getByText(/mínimo 3 caracteres/i)).toBeInTheDocument();
    });
  });

  it("shows validation error for missing dates", async () => {
    render(<PollForm onSubmit={vi.fn()} />);
    await userEvent.type(screen.getByLabelText(/título/i), "Título válido");
    await userEvent.click(screen.getByRole("button", { name: /criar enquete/i }));
    await waitFor(() => {
      expect(screen.getByText(/data de início é obrigatória/i)).toBeInTheDocument();
    });
  });

  it("adds a new option when clicking 'Adicionar opção'", async () => {
    render(<PollForm onSubmit={vi.fn()} />);
    expect(screen.getAllByPlaceholderText(/opção/i)).toHaveLength(3);
    await userEvent.click(screen.getByRole("button", { name: /adicionar opção/i }));
    expect(screen.getAllByPlaceholderText(/opção/i)).toHaveLength(4);
  });

  it("removes an option when clicking the remove button (when > 3 options)", async () => {
    render(<PollForm onSubmit={vi.fn()} />);
    await userEvent.click(screen.getByRole("button", { name: /adicionar opção/i }));
    expect(screen.getAllByPlaceholderText(/opção/i)).toHaveLength(4);
    await userEvent.click(screen.getAllByLabelText(/remover opção/i)[0]);
    expect(screen.getAllByPlaceholderText(/opção/i)).toHaveLength(3);
  });

  it("does not show remove buttons when there are exactly 3 options", () => {
    render(<PollForm onSubmit={vi.fn()} />);
    expect(screen.queryAllByLabelText(/remover opção/i)).toHaveLength(0);
  });

  it("shows error when provided", () => {
    render(<PollForm onSubmit={vi.fn()} error="Erro ao criar enquete" />);
    expect(screen.getByText("Erro ao criar enquete")).toBeInTheDocument();
  });

  it("shows loading state", () => {
    render(<PollForm onSubmit={vi.fn()} loading />);
    expect(screen.getByRole("button", { name: /criar enquete/i })).toBeDisabled();
  });
});
