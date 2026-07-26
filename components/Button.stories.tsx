import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Button } from "./Button";

const meta: Meta<typeof Button> = {
  title: "Components/Button",
  component: Button,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "This page documents the button components used across the interface to ensure consistency in interaction, appearance, and behavior. It includes primary and secondary button styles along with their various states—default, hover and disabled. Buttons are designed to be accessible and responsive, with clearly defined sizes, color themes, and icon support.",
      },
    },
  },
  argTypes: {
    variant: { control: "inline-radio", options: ["primary", "secondary", "tertiary"] },
    size: { control: "inline-radio", options: ["regular", "medium", "small"] },
    widthType: { control: "inline-radio", options: ["fixed", "flexible"] },
    disabled: { control: "boolean" },
    children: { control: "text" },
  },
  args: {
    children: "Button text",
    variant: "primary",
    size: "regular",
    widthType: "flexible",
    disabled: false,
  },
};
export default meta;

type Story = StoryObj<typeof Button>;

export const Primary: Story = { args: { variant: "primary" } };
export const Secondary: Story = { args: { variant: "secondary" } };
export const Tertiary: Story = { args: { variant: "tertiary" } };
export const Disabled: Story = { args: { variant: "primary", disabled: true } };

const LoginIcon = () => (
  <svg viewBox="0 0 20 20" fill="none" width="16" height="16" aria-hidden>
    <path
      d="M11 3H15a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1h-4M8 13l3-3-3-3M3 10h8"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const WithIcon: Story = {
  args: { variant: "primary", icon: <LoginIcon /> },
};

export const Sizes: Story = {
  render: (args) => (
    <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
      <Button {...args} size="regular">Regular</Button>
      <Button {...args} size="medium">Medium</Button>
      <Button {...args} size="small">Small</Button>
    </div>
  ),
};