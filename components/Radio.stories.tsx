import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useState } from "react";
import { Radio } from "./Radio";
import { RadioGroup } from "./RadioGroup";

const meta: Meta<typeof Radio> = {
  title: "Components/Radio",
  component: Radio,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "The radio button lets users select one option from a group of mutually exclusive choices. States: default (unselected), active (filled dot), and disabled (non-interactive). Labels can sit to the right (standard), left, top, or bottom. Available in small, medium, and large sizes.",
      },
    },
  },
  argTypes: {
    size: { control: "inline-radio", options: ["small", "medium", "large"] },
    labelPosition: { control: "inline-radio", options: ["right", "left", "top", "bottom"] },
    disabled: { control: "boolean" },
    checked: { control: "boolean" },
    label: { control: "text" },
  },
  args: {
    label: "Label",
    size: "small",
    labelPosition: "right",
    name: "demo",
    checked: false,
    disabled: false,
  },
};
export default meta;

type Story = StoryObj<typeof Radio>;

export const Default: Story = {};
export const Selected: Story = { args: { checked: true } };
export const Disabled: Story = { args: { disabled: true } };

export const Sizes: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 24, alignItems: "center" }}>
      <Radio name="s" label="Small" size="small" defaultChecked />
      <Radio name="s2" label="Medium" size="medium" defaultChecked />
      <Radio name="s3" label="Large" size="large" defaultChecked />
    </div>
  ),
};

export const LabelPositions: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 32, alignItems: "center" }}>
      <Radio name="p1" label="Right" labelPosition="right" defaultChecked />
      <Radio name="p2" label="Left" labelPosition="left" defaultChecked />
      <Radio name="p3" label="Top" labelPosition="top" defaultChecked />
      <Radio name="p4" label="Bottom" labelPosition="bottom" defaultChecked />
    </div>
  ),
};

export const Group: Story = {
  render: () => {
    const [value, setValue] = useState("mit");
    return (
      <RadioGroup
        name="license"
        value={value}
        onChange={setValue}
        options={[
          { label: "MIT", value: "mit" },
          { label: "Apache-2.0", value: "apache" },
          { label: "GPL-3.0", value: "gpl" },
          { label: "Proprietary (disabled)", value: "prop", disabled: true },
        ]}
      />
    );
  },
};