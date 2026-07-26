import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { InlineLink } from "./InlineLink";

const meta: Meta<typeof InlineLink> = {
  title: "Components/InlineLink",
  component: InlineLink,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "The Inline Link is used within blocks of text to reference external pages, internal navigation, or contextual actions. States: default (purple), hover (dark purple, underlined), active (non-interactive), disabled, and not-interactive.",
      },
    },
  },
  argTypes: {
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
    emphasized: { control: "boolean" },
    active: { control: "boolean" },
    disabled: { control: "boolean" },
    nonInteractive: { control: "boolean" },
    children: { control: "text" },
  },
  args: {
    children: "Link",
    href: "#",
    size: "md",
  },
};
export default meta;

type Story = StoryObj<typeof InlineLink>;

export const Default: Story = {};
export const Emphasized: Story = { args: { emphasized: true, children: "Link" } };
export const Active: Story = { args: { active: true, children: "Link" } };
export const Disabled: Story = { args: { disabled: true, size: "lg", children: "@radix-ui/react-alert-dialog" } };
export const NotInteractive: Story = { args: { nonInteractive: true, size: "lg", children: "@radix-ui/react-alert-dialog" } };

export const InContext: Story = {
  render: () => (
    <p style={{ maxWidth: 520, fontSize: 14, lineHeight: "22px", color: "#101010" }}>
      This package depends on{" "}
      <InlineLink href="#" size="md">@radix-ui/react-alert-dialog</InlineLink>{" "}
      and is documented in the{" "}
      <InlineLink href="#" size="md">component guide</InlineLink>. Hover either to see
      the underline.
    </p>
  ),
};

export const AllStates: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 10, fontSize: 14 }}>
      <div><span style={{ color: "#666" }}>Default: </span><InlineLink href="#">Link</InlineLink></div>
      <div><span style={{ color: "#666" }}>Emphasized: </span><InlineLink href="#" emphasized>Link</InlineLink></div>
      <div><span style={{ color: "#666" }}>Active: </span><InlineLink active>Link</InlineLink></div>
      <div><span style={{ color: "#666" }}>Disabled: </span><InlineLink disabled size="lg">@radix-ui/react-alert-dialog</InlineLink></div>
      <div><span style={{ color: "#666" }}>Not-interactive: </span><InlineLink nonInteractive size="lg">@radix-ui/react-alert-dialog</InlineLink></div>
    </div>
  ),
};
