import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Breadcrumb } from "./Breadcrumb";

const meta: Meta<typeof Breadcrumb> = {
  title: "Components/Breadcrumb",
  component: Breadcrumb,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Breadcrumbs visually represent a folder and file structure, helping users understand their current location in the hierarchy, especially when navigating deeply nested directories. This component is typically placed below the secondary navigation, built from a horizontal group of link items—each representing a parent folder or file in the path. States: default (navigable link), hover (interactive), active (current page, non-interactive), and highlighted (root folder).",
      },
    },
  },
  argTypes: {
    collapsed: { control: "boolean" },
    visibleTrailing: { control: { type: "number", min: 1, max: 4 } },
  },
};
export default meta;

type Story = StoryObj<typeof Breadcrumb>;

const path = [
  { label: "Home", href: "#" },
  { label: "Projects", href: "#" },
  { label: "License DB", href: "#" },
  { label: "Current file" },
];

export const Default: Story = {
  args: { items: path },
};

export const Collapsed: Story = {
  args: {
    items: [
      { label: "Home", href: "#" },
      { label: "Projects", href: "#" },
      { label: "License DB", href: "#" },
      { label: "Reports", href: "#" },
      { label: "2026", href: "#" },
      { label: "Current file" },
    ],
    collapsed: true,
    visibleTrailing: 2,
  },
};

export const HighlightedRoot: Story = {
  args: {
    items: [
      { label: "Root", href: "#", highlighted: true },
      { label: "Folder", href: "#" },
      { label: "Current file" },
    ],
  },
};

export const States: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <div>
        <p style={{ fontSize: 12, color: "#666", marginBottom: 4 }}>
          Default & active (hover the purple links to see the hover state):
        </p>
        <Breadcrumb items={path} />
      </div>
      <div>
        <p style={{ fontSize: 12, color: "#666", marginBottom: 4 }}>Highlighted root:</p>
        <Breadcrumb
          items={[
            { label: "Root", href: "#", highlighted: true },
            { label: "Folder", href: "#" },
            { label: "Current" },
          ]}
        />
      </div>
      <div>
        <p style={{ fontSize: 12, color: "#666", marginBottom: 4 }}>Collapsed:</p>
        <Breadcrumb items={path.concat({ label: "Deeper" }, { label: "End" })} collapsed />
      </div>
    </div>
  ),
};