import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "./Button";

const meta: Meta<typeof Button> = {
  title: "UI/Button",
  component: Button,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["primary", "secondary", "ghost", "danger"],
    },
    size: {
      control: "select",
      options: ["sm", "md", "lg"],
    },
    loading: { control: "boolean" },
    disabled: { control: "boolean" },
  },
};

export default meta;
type Story = StoryObj<typeof Button>;

export const Primary: Story = {
  args: { children: "Criar enquete", variant: "primary" },
};

export const Secondary: Story = {
  args: { children: "Cancelar", variant: "secondary" },
};

export const Ghost: Story = {
  args: { children: "Voltar", variant: "ghost" },
};

export const Danger: Story = {
  args: { children: "Excluir", variant: "danger" },
};

export const Loading: Story = {
  args: { children: "Salvando...", loading: true },
};

export const Disabled: Story = {
  args: { children: "Desabilitado", disabled: true },
};

export const Small: Story = {
  args: { children: "Pequeno", size: "sm" },
};

export const Large: Story = {
  args: { children: "Grande", size: "lg" },
};
