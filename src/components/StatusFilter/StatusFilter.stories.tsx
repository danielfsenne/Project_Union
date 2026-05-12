import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { StatusFilter } from "./StatusFilter";
import type { FilterOption } from "./StatusFilter";

const meta: Meta<typeof StatusFilter> = {
  title: "Components/StatusFilter",
  component: StatusFilter,
  parameters: { layout: "padded", backgrounds: { default: "dark" } },
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof StatusFilter>;

export const Default: Story = {
  render: () => {
    const [value, setValue] = useState<FilterOption>("all");
    return <StatusFilter value={value} onChange={setValue} />;
  },
};

export const OngoingSelected: Story = {
  render: () => {
    const [value, setValue] = useState<FilterOption>("ongoing");
    return <StatusFilter value={value} onChange={setValue} />;
  },
};
