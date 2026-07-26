import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Alert } from "./Alert";

const meta: Meta<typeof Alert> = {
  title: "Components/Alert",
  component: Alert,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "The Alert component displays contextual messages to inform users of important actions or system statuses—such as success, warning, error, and info. It supports multiple variations, including with or without a title, and optional close icons for dismissible alerts.",
      },
    },
  },
  argTypes: {
    type: { control: "inline-radio", options: ["error", "warning", "info", "success"] },
    title: { control: "text" },
    description: { control: "text" },
    buttonText: { control: "text" },
    dismissible: { control: "boolean" },
  },
  args: {
    type: "error",
    title: "Title",
    description: "Description",
    buttonText: "Button text",
    dismissible: true,
  },
};
export default meta;

type Story = StoryObj<typeof Alert>;

// --- One per type ---
export const Error: Story = { args: { type: "error" } };
export const Warning: Story = { args: { type: "warning" } };
export const Info: Story = { args: { type: "info" } };
export const Success: Story = { args: { type: "success" } };

// --- Content versions (from the Figma frame) ---
export const V1_TitleDescriptionButton: Story = {
  name: "Version 1 · Title, description & button",
  args: { type: "info", title: "Title", description: "Description", buttonText: "Button text" },
};

export const V2_TitleDescription: Story = {
  name: "Version 2 · Title & description",
  args: { type: "warning", title: "Title", description: "Description", buttonText: undefined },
};

export const V3_DescriptionButton: Story = {
  name: "Version 3 · Description & button",
  args: { type: "success", title: undefined, description: "Description", buttonText: "Button text" },
};

export const V4_DescriptionOnly: Story = {
  name: "Version 4 · Only description",
  args: { type: "error", title: undefined, description: "Description", buttonText: undefined },
};

// --- All types at a glance ---
export const AllTypes: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 16, width: 720 }}>
      <Alert type="error" title="Error alert" description="Something went wrong." buttonText="Button text" />
      <Alert type="warning" title="Warning alert" description="Please double-check this." buttonText="Button text" />
      <Alert type="info" title="Info alert" description="Here's something to note." buttonText="Button text" />
      <Alert type="success" title="Success alert" description="Your changes were saved." buttonText="Button text" />
    </div>
  ),
};