import type { Meta, StoryObj } from "@storybook/react";
import { PollForm } from "./PollForm";

const meta: Meta<typeof PollForm> = {
  title: "Components/PollForm",
  component: PollForm,
  parameters: { layout: "padded", backgrounds: { default: "dark" } },
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof PollForm>;

export const Default: Story = {
  args: {
    onSubmit: (data) => console.log("Form submitted:", data),
  },
};

export const Loading: Story = {
  args: {
    onSubmit: () => {},
    loading: true,
  },
};

export const WithError: Story = {
  args: {
    onSubmit: () => {},
    error: "Erro ao conectar ao servidor. Tente novamente.",
  },
};
