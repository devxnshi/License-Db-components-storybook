import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { PageHeading } from "./PageHeading";
import { Button } from "./Button";

const meta: Meta<typeof PageHeading> = {
  title: "Components/PageHeading",
  component: PageHeading,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "The Page Heading area sits at the top of a page and establishes context for the content below. It pairs a prominent page title with an actions slot (a search bar by default, or any custom controls), and can optionally show a breadcrumb trail for pages nested deep in the hierarchy. A divider separates it from the page body, keeping headers consistent across the application.",
      },
    },
  },
  argTypes: {
    title: { control: "text" },
    searchPlaceholder: { control: "text" },
  },
  args: { title: "License", searchPlaceholder: "Search Licenses" },
};
export default meta;

type Story = StoryObj<typeof PageHeading>;

export const WithoutBreadcrumbs: Story = {
  render: (args) => (
    <div style={{ width: 1000 }}>
      <PageHeading {...args} />
    </div>
  ),
};

export const WithBreadcrumbs: Story = {
  render: (args) => (
    <div style={{ width: 1000 }}>
      <PageHeading
        {...args}
        breadcrumbs={[
          { label: "Home", href: "#" },
          { label: "Licenses", href: "#" },
          { label: "License" },
        ]}
      />
    </div>
  ),
};
