import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useState } from "react";
import { Chip } from "./Chip";

const meta: Meta<typeof Chip> = {
  title: "Components/Chip",
  component: Chip,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "The Chip component is a compact, interactive element used to display brief contextual information such as uploaded files, filters, or tags—with the option to dismiss them. Variants: primary (filled), secondary (outlined), and not-interactive (plain tag). States: default, hover, and active/selected.",
      },
    },
  },
  argTypes: {
    variant: { control: "inline-radio", options: ["primary", "secondary", "notInteractive"] },
    size: { control: "inline-radio", options: ["regular", "small"] },
    selected: { control: "boolean" },
    children: { control: "text" },
  },
  args: {
    children: "components.zip",
    variant: "primary",
    size: "regular",
    selected: false,
  },
};
export default meta;

type Story = StoryObj<typeof Chip>;

export const Primary: Story = { args: { variant: "primary", onRemove: () => {} } };
export const PrimaryActive: Story = { args: { variant: "primary", selected: true, onRemove: () => {} } };
export const Secondary: Story = { args: { variant: "secondary", onRemove: () => {} } };
export const SecondaryActive: Story = { args: { variant: "secondary", selected: true, onRemove: () => {} } };
export const NotInteractive: Story = { args: { variant: "notInteractive", children: "components" } };
export const Small: Story = { args: { variant: "notInteractive", size: "small", children: "Components" } };

export const Removable: Story = {
  render: () => {
    const [chips, setChips] = useState(["components.zip", "readme.md", "license.txt"]);
    return (
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        {chips.map((c) => (
          <Chip key={c} variant="primary" onRemove={() => setChips((prev) => prev.filter((x) => x !== c))}>
            {c}
          </Chip>
        ))}
        {chips.length === 0 && <span style={{ color: "#616161", fontSize: 14 }}>All chips dismissed.</span>}
      </div>
    );
  },
};

export const AllVariants: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
        <Chip variant="primary" onRemove={() => {}}>Primary</Chip>
        <Chip variant="primary" selected onRemove={() => {}}>Primary active</Chip>
      </div>
      <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
        <Chip variant="secondary" onRemove={() => {}}>Secondary</Chip>
        <Chip variant="secondary" selected onRemove={() => {}}>Secondary active</Chip>
      </div>
      <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
        <Chip variant="notInteractive">Not-interactive</Chip>
        <Chip variant="notInteractive" size="small">Small</Chip>
      </div>
    </div>
  ),
};