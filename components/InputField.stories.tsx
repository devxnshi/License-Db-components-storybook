import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { InputField } from "./InputField";
import { Button } from "./Button";

const meta: Meta<typeof InputField> = {
  title: "Components/InputField",
  component: InputField,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "The Input Fields & Dropdowns component includes text inputs and selection dropdowns for forms and data entry. It supports variations such as fields with or without labels, optional helper text, leading icons, and a CTA action, in Regular and Medium sizes, across default, active (focused), and disabled states.",
      },
    },
  },
  argTypes: {
    size: { control: "inline-radio", options: ["regular", "medium"] },
    label: { control: "text" },
    helperText: { control: "text" },
    placeholder: { control: "text" },
    disabled: { control: "boolean" },
  },
  args: {
    label: "Label",
    placeholder: "type here",
    size: "regular",
    disabled: false,
  },
};
export default meta;

type Story = StoryObj<typeof InputField>;

export const WithLabel: Story = {};
export const WithHelperText: Story = { args: { helperText: "Helper text" } };
export const WithoutLabel: Story = { args: { label: undefined } };
export const Medium: Story = { args: { size: "medium" } };
export const Disabled: Story = { args: { disabled: true, helperText: "Helper text" } };

export const WithCTA: Story = {
  args: {
    label: undefined,
    placeholder: "type here",
    ctaLabel: "Go",
  },
};

export const AllStates: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <InputField label="Default" placeholder="type here" />
      <InputField label="With helper text" placeholder="type here" helperText="Helper text" />
      <InputField label="Disabled" placeholder="type here" disabled helperText="Helper text" />
    </div>
  ),
};