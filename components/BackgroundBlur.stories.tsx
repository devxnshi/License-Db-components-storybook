import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useState } from "react";
import { BackgroundBlur } from "./BackgroundBlur";
import { Button } from "./Button";

const meta: Meta<typeof BackgroundBlur> = {
  title: "Components/BackgroundBlur",
  component: BackgroundBlur,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "The Background Blur applies a soft blur and dimming effect to content behind an overlay such as a modal, panel, or menu. It reduces visual distraction and reinforces focus on the active layer without fully hiding the underlying context, signalling that background content is temporarily inactive until the overlay is dismissed. Available in light and dark tints.",
      },
    },
  },
  argTypes: {
    variant: { control: "inline-radio", options: ["light", "dark"] },
  },
  args: { variant: "light" },
};
export default meta;

type Story = StoryObj<typeof BackgroundBlur>;

// Sample page content to sit behind the blur
const SampleContent = () => (
  <div style={{ padding: 24, lineHeight: 1.6, fontSize: 14, color: "#101010" }}>
    <h2 style={{ fontSize: 24, fontWeight: 700, marginBottom: 12 }}>License Database</h2>
    <p>MIT, Apache-2.0, GPL-3.0, BSD-3-Clause, MPL-2.0…</p>
    <p>Rows of content that should appear blurred and dimmed behind the overlay.</p>
    <p>The Background Blur keeps this context faintly visible while focusing attention forward.</p>
  </div>
);

export const Light: Story = {
  render: (args) => (
    <div style={{ position: "relative", width: 520, height: 320, overflow: "hidden", border: "1px solid #cecece", borderRadius: 4 }}>
      <SampleContent />
      <BackgroundBlur {...args} variant="light" fullscreen={false} />
    </div>
  ),
};

export const Dark: Story = {
  render: (args) => (
    <div style={{ position: "relative", width: 520, height: 320, overflow: "hidden", border: "1px solid #cecece", borderRadius: 4 }}>
      <SampleContent />
      <BackgroundBlur {...args} variant="dark" fullscreen={false} />
    </div>
  ),
};

export const WithForegroundContent: Story = {
  render: (args) => (
    <div style={{ position: "relative", width: 520, height: 320, overflow: "hidden", border: "1px solid #cecece", borderRadius: 4 }}>
      <SampleContent />
      <BackgroundBlur {...args} variant="dark" fullscreen={false}>
        <div style={{ background: "white", borderRadius: 4, padding: 24, boxShadow: "0 4px 6px rgba(0,0,0,0.15)" }}>
          <p style={{ fontSize: 16 }}>Foreground panel sits crisply above the blur.</p>
        </div>
      </BackgroundBlur>
    </div>
  ),
};

export const Toggle: Story = {
  render: () => {
    const [show, setShow] = useState(false);
    return (
      <div style={{ position: "relative", width: 520, height: 320, overflow: "hidden", border: "1px solid #cecece", borderRadius: 4 }}>
        <SampleContent />
        <div style={{ padding: 24 }}>
          <Button onClick={() => setShow(true)}>Show overlay</Button>
        </div>
        {show && (
          <BackgroundBlur variant="dark" fullscreen={false} onClick={() => setShow(false)}>
            <div style={{ background: "white", borderRadius: 4, padding: 24 }}>
              <p style={{ fontSize: 16, marginBottom: 12 }}>Click anywhere outside to dismiss.</p>
              <Button variant="secondary" onClick={() => setShow(false)}>Close</Button>
            </div>
          </BackgroundBlur>
        )}
      </div>
    );
  },
};