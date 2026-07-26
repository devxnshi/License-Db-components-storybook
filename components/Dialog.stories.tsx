import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useState } from "react";
import { Dialog } from "./Dialog";
import { Button } from "./Button";
import { InputField } from "./InputField";

const meta: Meta<typeof Dialog> = {
  title: "Components/Dialog",
  component: Dialog,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "The Dialog Modal presents focused content or actions in a layer above the main interface, capturing attention for tasks that require a decision or input—such as uploading a file or confirming a deletion. Variations include a standard dialog, a destructive dialog with a warning icon and red action button, and a dialog with a slot for custom content.",
      },
    },
  },
};
export default meta;

type Story = StoryObj<typeof Dialog>;

// Renders a dialog fully inside a bounded, relative preview box.
const Stage = ({
  render,
}: {
  render: (open: boolean, setOpen: (v: boolean) => void) => React.ReactNode;
}) => {
  const [open, setOpen] = useState(true);
  return (
    <div
      style={{
        position: "relative",
        height: 440,
        width: "100%",
        overflow: "hidden",
        borderRadius: 8,
        background:
          "repeating-linear-gradient(45deg,#f6f6f6,#f6f6f6 12px,#fff 12px,#fff 24px)",
      }}
    >
      {!open && (
        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Button onClick={() => setOpen(true)}>Reopen dialog</Button>
        </div>
      )}
      {render(open, setOpen)}
    </div>
  );
};

export const Standard: Story = {
  render: () => (
    <Stage
      render={(open, setOpen) => (
        <Dialog
          fullscreen={false}
          open={open}
          onClose={() => setOpen(false)}
          title="Add File"
          description="Select a file to upload and include it in the current analysis. Supported formats may vary based on the agent configuration."
          confirmLabel="Upload File"
          onConfirm={() => setOpen(false)}
        />
      )}
    />
  ),
};

export const Destructive: Story = {
  render: () => (
    <Stage
      render={(open, setOpen) => (
        <Dialog
          fullscreen={false}
          open={open}
          onClose={() => setOpen(false)}
          destructive
          title="Delete License"
          description="Are you sure you want to delete this License? This action cannot be undone and will remove all license related data permanently."
          confirmLabel="Delete"
          onConfirm={() => setOpen(false)}
        />
      )}
    />
  ),
};

export const WithCustomContent: Story = {
  name: "Instance (custom content)",
  render: () => (
    <Stage
      render={(open, setOpen) => (
        <Dialog
          fullscreen={false}
          open={open}
          onClose={() => setOpen(false)}
          title="Rename License"
          confirmLabel="Save"
          onConfirm={() => setOpen(false)}
        >
          <InputField label="New name" placeholder="Enter a name" containerClassName="w-full" />
        </Dialog>
      )}
    />
  ),
};