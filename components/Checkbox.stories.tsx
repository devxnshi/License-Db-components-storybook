import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useState } from "react";
import { Checkbox } from "./Checkbox";
import { CheckboxGroup } from "./CheckboxGroup";

const meta: Meta<typeof Checkbox> = {
  title: "Components/Checkbox",
  component: Checkbox,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "The checkbox lets users select one or more options from a list, or toggle an individual setting on or off. States: default (unselected), active (checked), and disabled (non-interactive). Labels can sit to the right (standard), left, top, or bottom, and the control comes in small, medium, and large sizes.",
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
    size: "medium",
    labelPosition: "right",
    name: "demo",
    checked: false,
    disabled: false,
  },
};
export default meta;

type Story = StoryObj<typeof Checkbox>;

export const Default: Story = {};
export const Checked: Story = { args: { checked: true } };
export const Disabled: Story = { args: { disabled: true } };
export const DisabledChecked: Story = { args: { disabled: true, checked: true } };

export const Sizes: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 24, alignItems: "center" }}>
      <Checkbox name="s1" label="Small" size="small" defaultChecked />
      <Checkbox name="s2" label="Medium" size="medium" defaultChecked />
      <Checkbox name="s3" label="Large" size="large" defaultChecked />
    </div>
  ),
};

export const LabelPositions: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 32, alignItems: "center" }}>
      <Checkbox name="p1" label="Right" labelPosition="right" defaultChecked />
      <Checkbox name="p2" label="Left" labelPosition="left" defaultChecked />
      <Checkbox name="p3" label="Top" labelPosition="top" defaultChecked />
      <Checkbox name="p4" label="Bottom" labelPosition="bottom" defaultChecked />
    </div>
  ),
};

export const Group: Story = {
  render: () => {
    const [values, setValues] = useState<string[]>(["mit"]);
    return (
      <CheckboxGroup
        name="licenses"
        value={values}
        onChange={setValues}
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