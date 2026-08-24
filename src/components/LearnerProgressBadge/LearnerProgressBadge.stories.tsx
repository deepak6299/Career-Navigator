import type { Meta, StoryObj } from "@storybook/react";
import LearnerProgressBadge from "./LearnerProgressBadge";

const meta: Meta<typeof LearnerProgressBadge> = {
  title: "Components/LearnerProgressBadge",
  component: LearnerProgressBadge,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
};

export default meta;

type Story = StoryObj<typeof LearnerProgressBadge>;

export const Default: Story = {
  args: {
    status: "default",
  },
};

export const InProgress: Story = {
  args: {
    status: "in-progress",
  },
};

export const Completed: Story = {
  args: {
    status: "completed",
  },
};

export const Disabled: Story = {
  args: {
    status: "disabled",
  },
};