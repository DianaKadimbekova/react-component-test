import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { Toast, type ToastProps } from "../components/Toast/Toast";

const meta: Meta<typeof Toast> = {
  title: "Feedback/Toast",
  component: Toast,
};
export default meta;

type Story = StoryObj<typeof Toast>;

const Example = (args: ToastProps) => {
  const [visible, setVisible] = useState(true);
  return visible ? (
    <Toast {...args} onClose={() => setVisible(false)} />
  ) : (
    <button onClick={() => setVisible(true)}>Show Toast</button>
  );
};

export const Success: Story = {
  render: (args) => <Example {...args} />,
  args: {
    message: "Operation successful!",
    type: "success",
    duration: 2000,
    showCloseButton: true,
  },
};

export const Error: Story = {
  render: (args) => <Example {...args} />,
  args: {
    message: "Something went wrong.",
    type: "error",
    duration: 3000,
    showCloseButton: true,
  },
};

export const Info_Long: Story = {
  render: (args) => <Example {...args} />,
  args: {
    message: "This is some info. The toast will auto-dismiss after 6 seconds.",
    type: "info",
    duration: 6000,
    showCloseButton: false,
  },
};

export const ManualCloseOnly: Story = {
  render: (args) => <Example {...args} />,
  args: {
    message: "You must close this manually.",
    type: "warning",
    duration: 0,
    showCloseButton: true,
  },
};
