import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Icon, type IconName } from "./Icon";

const allNames: IconName[] = [
  "chevron-down", "chevron-up", "chevron-right", "chevron-left",
  "arrow-left", "arrow-right",
  "close", "plus", "minus", "check",
  "search", "eye", "eye-off",
  "user", "folder", "file", "file-edit", "copy", "edit", "calendar", "tag",
  "delete", "download", "upload", "import", "export", "login", "logout",
  "more-horizontal", "more-vertical", "undo", "history", "star", "star-filled",
  "error", "success", "info", "warning",
  "error-filled", "success-filled", "info-filled", "warning-filled",
];

const meta: Meta<typeof Icon> = {
  title: "Components/Icon",
  component: Icon,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "The system-wide icon library used across the product interface. Icons are scalable vector graphics optimized for clarity and consistency, designed to maintain visual harmony with the UI. Available at any size (the design uses 16, 20, and 24px) and colored via currentColor, so text-color utilities apply. Icons by Devanshi (CC BY 4.0).",
      },
    },
  },
  argTypes: {
    name: { control: "select", options: allNames },
    size: { control: { type: "number", min: 12, max: 48 } },
  },
  args: { name: "search", size: 24 },
};
export default meta;

type Story = StoryObj<typeof Icon>;

export const Single: Story = {};

export const Sizes: Story = {
  render: (args) => (
    <div style={{ display: "flex", gap: 24, alignItems: "flex-end" }}>
      {[16, 20, 24, 32].map((s) => (
        <div key={s} style={{ textAlign: "center" }}>
          <Icon {...args} size={s} />
          <div style={{ fontSize: 11, color: "#616161", marginTop: 4 }}>{s}px</div>
        </div>
      ))}
    </div>
  ),
};

export const Colored: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 16 }}>
      <Icon name="warning" size={24} className="text-[#af4f00]" />
      <Icon name="error" size={24} className="text-[#d02216]" />
      <Icon name="success" size={24} className="text-[#2e7d32]" />
      <Icon name="info" size={24} className="text-[#0076b6]" />
      <Icon name="star-filled" size={24} className="text-[#74167e]" />
    </div>
  ),
};

export const Gallery: Story = {
  render: () => (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(96px, 1fr))",
        gap: 8,
      }}
    >
      {allNames.map((name) => (
        <div
          key={name}
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 6,
            padding: 12,
            border: "1px solid #e1e1e1",
            borderRadius: 4,
          }}
        >
          <Icon name={name} size={24} className="text-[#101010]" />
          <span style={{ fontSize: 10, color: "#616161", textAlign: "center" }}>{name}</span>
        </div>
      ))}
    </div>
  ),
};