import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useState } from "react";
import { SearchBar } from "./SearchBar";

const meta: Meta<typeof SearchBar> = {
  title: "Components/SearchBar",
  component: SearchBar,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "The Search Bar lets users input and submit search queries. Built for quick discoverability and consistent behavior across screens. Two sizes: Regular (prominent placements like headers or dashboards) and Small (dense layouts like tables, toolbars, or side panels). States: default, active (focused), searched (query entered, with a clear button), and disabled.",
      },
    },
  },
  argTypes: {
    size: { control: "inline-radio", options: ["regular", "small"] },
    placeholder: { control: "text" },
    disabled: { control: "boolean" },
  },
  args: { size: "regular", placeholder: "Search", disabled: false },
};
export default meta;

type Story = StoryObj<typeof SearchBar>;

export const Regular: Story = {};
export const Small: Story = { args: { size: "small" } };
export const Searched: Story = { args: { defaultValue: "Searching" } as never };
export const Disabled: Story = { args: { disabled: true } };

export const Interactive: Story = {
  render: (args) => {
    const [query, setQuery] = useState("");
    const [submitted, setSubmitted] = useState("");
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <SearchBar
          {...args}
          value={query}
          onChange={setQuery}
          onSearch={setSubmitted}
          onClear={() => setSubmitted("")}
        />
        <p style={{ fontSize: 12, color: "#616161" }}>
          {submitted ? `Searched for: "${submitted}"` : "Type and press Enter to search."}
        </p>
      </div>
    );
  },
};