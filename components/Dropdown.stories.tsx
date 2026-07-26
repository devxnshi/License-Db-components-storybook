import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Dropdown } from "./Dropdown";

const options = [
  { label: "MIT", value: "mit" },
  { label: "Apache-2.0", value: "apache" },
  { label: "GPL-3.0", value: "gpl" },
  { label: "BSD-3-Clause", value: "bsd" },
];

const meta: Meta<typeof Dropdown> = {
  title: "Components/Dropdown",
  component: Dropdown,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Selection dropdown built on the same field styling as Input Field. Supports labels, helper text, Regular/Medium sizes, and default, active (focused), and disabled states.",
      },
    },
  },
  argTypes: {
    size: { control: "inline-radio", options: ["regular", "medium"] },
    label: { control: "text" },
    helperText: { control: "text" },
    disabled: { control: "boolean" },
  },
  args: {
    label: "License",
    placeholder: "Select a license",
    size: "regular",
    options,
    disabled: false,
  },
};
export default meta;

type Story = StoryObj<typeof Dropdown>;

export const WithLabel: Story = {};
export const WithHelperText: Story = { args: { helperText: "Choose the primary license" } };
export const WithoutLabel: Story = { args: { label: undefined } };
export const Medium: Story = { args: { size: "medium" } };
export const Disabled: Story = { args: { disabled: true } };