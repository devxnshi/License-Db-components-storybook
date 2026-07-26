import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useState } from "react";
import { MainNavigation, type NavItem } from "./MainNavigation";

const items: NavItem[] = [
  { id: "dashboard", label: "Dashboard", icon: "user" },
  {
    id: "users",
    label: "Users",
    icon: "user",
    children: [
      { id: "users-list", label: "User List" },
      { id: "users-add", label: "Add User" },
    ],
  },
  {
    id: "license",
    label: "License",
    icon: "file",
    children: [
      { id: "license-list", label: "License List" },
      { id: "license-add", label: "Add New License" },
      { id: "license-compare", label: "Compare Licenses" },
      { id: "license-io", label: "Export/Import License" },
    ],
  },
  {
    id: "obligation",
    label: "Obligation",
    icon: "tag",
    children: [
      { id: "ob-list", label: "Obligation List" },
      { id: "ob-add", label: "Add Obligation" },
    ],
  },
  { id: "clients", label: "Manage Clients", icon: "folder" },
];

const meta: Meta<typeof MainNavigation> = {
  title: "Components/MainNavigation",
  component: MainNavigation,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "The Main Navigation provides consistent structure and behavior across the interface. It includes a logo header, menu items with multi-level (accordion) sub-navigation for areas like License, Users, and Obligation, a collapse control, and a user profile block, plus a version footer. Supports default, hover, active, and expanded states, and collapses to an icon rail.",
      },
    },
  },
};
export default meta;

type Story = StoryObj<typeof MainNavigation>;

const user = { name: "Donald Joe", role: "Admin", initial: "D" };

export const Expanded: Story = {
  render: () => {
    const [active, setActive] = useState("dashboard");
    return (
      <div style={{ height: 760 }}>
        <MainNavigation items={items} activeId={active} onNavigate={setActive} user={user} />
      </div>
    );
  },
};

export const Collapsed: Story = {
  render: () => {
    const [active, setActive] = useState("dashboard");
    return (
      <div style={{ height: 760 }}>
        <MainNavigation items={items} activeId={active} onNavigate={setActive} user={user} collapsed />
      </div>
    );
  },
};

export const Interactive: Story = {
  render: () => {
    const [active, setActive] = useState("license-list");
    const [collapsed, setCollapsed] = useState(false);
    return (
      <div style={{ height: 760, display: "flex" }}>
        <MainNavigation
          items={items}
          activeId={active}
          onNavigate={setActive}
          collapsed={collapsed}
          onToggleCollapse={() => setCollapsed((c) => !c)}
          user={user}
        />
        <div style={{ padding: 24, fontSize: 14 }}>
          <p>Active: <strong>{active}</strong></p>
          <p style={{ color: "#616161" }}>Click a section with a chevron to expand its sub-menu (one at a time). Toggle collapse for the icon rail.</p>
        </div>
      </div>
    );
  },
};