import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { AlertButton } from "./AlertButton";

const meta: Meta<typeof AlertButton> = {
  title: "Components/AlertButton",
  component: AlertButton,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Action buttons used inside Alerts. Each button is tinted to match its alert type (error, warning, info, success) and comes in primary, secondary, and tertiary styles with default, hover, and disabled states.",
      },
    },
  },
  argTypes: {
    type: { control: "inline-radio", options: ["error", "warning", "info", "success"] },
    buttonStyle: { control: "inline-radio", options: ["primary", "secondary", "tertiary"] },
    size: { control: "inline-radio", options: ["regular", "medium", "small"] },
    disabled: { control: "boolean" },
    children: { control: "text" },
  },
  args: {
    type: "error",
    buttonStyle: "primary",
    size: "regular",
    disabled: false,
    children: "Button text",
  },
};
export default meta;

type Story = StoryObj<typeof AlertButton>;

export const Primary: Story = { args: { buttonStyle: "primary" } };
export const Secondary: Story = { args: { buttonStyle: "secondary" } };
export const Tertiary: Story = { args: { buttonStyle: "tertiary", size: "small", children: "Reactivate" } };
export const Disabled: Story = { args: { buttonStyle: "primary", disabled: true } };

const types = ["error", "warning", "info", "success"] as const;
const styles = ["primary", "secondary", "tertiary"] as const;

export const AllVariants: Story = {
  render: () => (
    <table style={{ borderCollapse: "separate", borderSpacing: 16 }}>
      <thead>
        <tr>
          <th />
          {styles.map((s) => (
            <th key={s} style={{ textAlign: "left", textTransform: "capitalize", fontSize: 13, color: "#555" }}>
              {s}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {types.map((t) => (
          <tr key={t}>
            <td style={{ textTransform: "capitalize", fontSize: 13, color: "#555" }}>{t}</td>
            {styles.map((s) => (
              <td key={s}>
                <AlertButton
                  type={t}
                  buttonStyle={s}
                  size={s === "tertiary" ? "small" : "regular"}
                >
                  {s === "tertiary" ? "Reactivate" : "Button text"}
                </AlertButton>
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  ),
};