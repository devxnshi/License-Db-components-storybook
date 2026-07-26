import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { TextArea } from "./TextArea";
import { Button } from "./Button";

const meta: Meta<typeof TextArea> = {
  title: "Components/TextArea",
  component: TextArea,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "The Description Text Field is a multi-line input for capturing extended user input such as comments, descriptions, or additional details. It supports longer entries than a standard input and is common in forms, file metadata panels, or dialogs. Supports optional label, helper text, and a CTA action, across default, active (focused), and disabled states.",
      },
    },
  },
  argTypes: {
    label: { control: "text" },
    helperText: { control: "text" },
    placeholder: { control: "text" },
    disabled: { control: "boolean" },
    rows: { control: { type: "number", min: 2, max: 10 } },
  },
  args: {
    label: "Your description",
    placeholder: "Type your description here",
    disabled: false,
    rows: 3,
  },
};
export default meta;

type Story = StoryObj<typeof TextArea>;

export const WithLabel: Story = {};
export const WithHelperText: Story = { args: { helperText: "Helper text" } };
export const WithoutLabel: Story = { args: { label: undefined } };
export const Disabled: Story = { args: { disabled: true, helperText: "Helper text" } };

export const WithButton: Story = {
  args: {
    helperText: "Helper text",
    cta: <Button size="medium" widthType="flexible">Save</Button>,
  },
};

export const AllStates: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <TextArea label="Default" placeholder="Type your description here" helperText="Helper text" />
      <TextArea label="Disabled" placeholder="Type your description here" helperText="Helper text" disabled />
    </div>
  ),
};