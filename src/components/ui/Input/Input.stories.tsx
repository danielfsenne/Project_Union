import type { Meta, StoryObj } from "@storybook/react";
import { Input } from "./Input";

const meta: Meta<typeof Input> = {
  title: "UI/Input",
  component: Input,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof Input>;

export const Default: Story = {
  args: { label: "Título da enquete", placeholder: "Ex: Qual a melhor linguagem?" },
};

export const WithError: Story = {
  args: {
    label: "Título",
    placeholder: "Título",
    error: "O título deve ter no mínimo 3 caracteres",
  },
};

export const WithHint: Story = {
  args: {
    label: "Data de início",
    type: "datetime-local",
    hint: "Selecione quando a enquete começa",
  },
};

export const Disabled: Story = {
  args: { label: "Campo desabilitado", disabled: true, value: "Valor fixo" },
};
