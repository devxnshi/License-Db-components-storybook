import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useState } from "react";
import { Tabs } from "./Tabs";

const meta: Meta<typeof Tabs> = {
  title: "Components/Tabs",
  component: Tabs,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Tabs organize content into layered sections (tab panels), showing one panel at a time. They let users navigate between related views without leaving the page, improving accessibility and reducing visual clutter. The active tab is marked with a purple underline; the row sits on a full-width divider.",
      },
    },
  },
  argTypes: {
    size: { control: "inline-radio", options: ["regular", "small"] },
  },
  args: { size: "regular" },
};
export default meta;

type Story = StoryObj<typeof Tabs>;

const settingsTabs = [
  { label: "Report Settings", content: <p style={{ fontSize: 14 }}>Report settings panel.</p> },
  { label: "SPDX Report Settings", content: <p style={{ fontSize: 14 }}>SPDX report settings panel.</p> },
  { label: "Decision Settings", content: <p style={{ fontSize: 14 }}>Decision settings panel.</p> },
  { label: "Scan Settings", content: <p style={{ fontSize: 14 }}>Scan settings panel.</p> },
];

export const Regular: Story = {
  args: { tabs: settingsTabs, size: "regular" },
};

export const Small: Story = {
  args: {
    size: "small",
    tabs: [
      { label: "File", content: <p style={{ fontSize: 14 }}>File panel.</p> },
      { label: "Edit", content: <p style={{ fontSize: 14 }}>Edit panel.</p> },
      { label: "View", content: <p style={{ fontSize: 14 }}>View panel.</p> },
    ],
  },
};

export const WithDisabledTab: Story = {
  args: {
    tabs: [
      { label: "Report Settings", content: <p style={{ fontSize: 14 }}>Report settings panel.</p> },
      { label: "SPDX Report Settings", content: <p style={{ fontSize: 14 }}>SPDX panel.</p> },
      { label: "Locked", content: <p style={{ fontSize: 14 }}>Locked.</p>, disabled: true },
    ],
  },
};

export const Interactive: Story = {
  render: (args) => {
    const [index, setIndex] = useState(0);
    return (
      <div style={{ width: 700 }}>
        <Tabs {...args} tabs={settingsTabs} value={index} onChange={setIndex} />
        <p style={{ marginTop: 12, fontSize: 12, color: "#616161" }}>
          Active tab index: {index}
        </p>
      </div>
    );
  },
};