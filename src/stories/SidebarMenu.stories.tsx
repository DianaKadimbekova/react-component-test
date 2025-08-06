import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  SidebarMenu,
  type SidebarMenuProps,
  type MenuItemType,
} from "../components/SidebarMenu/SidebarMenu";

const meta: Meta<typeof SidebarMenu> = {
  title: "Navigation/SidebarMenu",
  component: SidebarMenu,
  tags: ["autodocs"],
};

export default meta;

type Story = StoryObj<typeof SidebarMenu>;

const oneLevelItems: MenuItemType[] = [
  { id: 1, label: "Пункт 1" },
  { id: 2, label: "Пункт 2" },
  { id: 3, label: "Пункт 3" },
];

const twoLevelItems: MenuItemType[] = [
  {
    id: 1,
    label: "Пункт 1",
    children: [
      { id: "1-1", label: "Підпункт 1-1" },
      { id: "1-2", label: "Підпункт 1-2" },
    ],
  },
  { id: 2, label: "Пункт 2" },
  {
    id: 3,
    label: "Пункт 3",
    children: [{ id: "3-1", label: "Підпункт 3-1" }],
  },
];

export const Default: Story = {
  render: (args: SidebarMenuProps) => {
    const [open, setOpen] = useState(false);
    return (
      <>
        <button onClick={() => setOpen(true)}>Відкрити меню</button>
        <SidebarMenu {...args} isOpen={open} onClose={() => setOpen(false)} />
      </>
    );
  },
  args: {
    items: oneLevelItems,
  },
};

export const WithTwoLevels: Story = {
  render: (args: SidebarMenuProps) => {
    const [open, setOpen] = useState(true);
    return (
      <>
        <button onClick={() => setOpen(true)}>Відкрити меню</button>
        <SidebarMenu {...args} isOpen={open} onClose={() => setOpen(false)} />
      </>
    );
  },
  args: {
    items: twoLevelItems,
  },
};

export const ClosedState: Story = {
  args: {
    items: oneLevelItems,
    isOpen: false,
    onClose: () => {},
  },
};
