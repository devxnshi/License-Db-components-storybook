import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useState } from "react";
import { Pagination } from "./Pagination";

const meta: Meta<typeof Pagination> = {
  title: "Components/Pagination",
  component: Pagination,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "The Pagination component allows users to navigate through large sets of content divided across multiple pages. It provides quick access to the previous and next pages, along with direct page number links, an active page indicator, and disabled ends.",
      },
    },
  },
  argTypes: {
    page: { control: { type: "number", min: 1 } },
    totalPages: { control: { type: "number", min: 1 } },
    siblingCount: { control: { type: "number", min: 0, max: 3 } },
  },
  args: { page: 1, totalPages: 10, siblingCount: 1 },
};
export default meta;

type Story = StoryObj<typeof Pagination>;

export const Default: Story = { args: { page: 3, totalPages: 10 } };

export const FirstPage: Story = {
  args: { page: 1, totalPages: 10 },
  name: "First page (Previous disabled)",
};

export const LastPage: Story = {
  args: { page: 10, totalPages: 10 },
  name: "Last page (Next disabled)",
};

export const FewPages: Story = { args: { page: 2, totalPages: 4 } };

export const Interactive: Story = {
  render: (args) => {
    const [page, setPage] = useState(args.page ?? 1);
    return (
      <Pagination
        {...args}
        page={page}
        onPageChange={setPage}
      />
    );
  },
  args: { page: 1, totalPages: 12 },
};