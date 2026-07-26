import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useState } from "react";
import {
  Table,
  TableHead,
  TableHeadCell,
  TableBody,
  TableRow,
  TableCell,
  type TableSize,
} from "./Table";

const meta: Meta<typeof Table> = {
  title: "Components/Table",
  component: Table,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Foundational table components: Table Head (the header row—column titles, with optional selection or sorting controls) and Table Cell (individual data entries, aligned to the header). They keep alignment, consistency, and accessibility, and come in Large, Medium, and Small sizes, with optional checkboxes and inline instances (icons, inputs, chips).",
      },
    },
  },
  argTypes: {
    size: { control: "inline-radio", options: ["large", "medium", "small"] },
  },
  args: { size: "large" },
};
export default meta;

type Story = StoryObj<typeof Table>;

const rows = [
  { name: "components.zip", license: "MIT", status: "Cleared" },
  { name: "readme.md", license: "Apache-2.0", status: "Pending" },
  { name: "license.txt", license: "GPL-3.0", status: "Cleared" },
];

export const Basic: Story = {
  render: (args) => (
    <Table {...args} style={{ width: 520 }}>
      <TableHead>
        <TableRow>
          <TableHeadCell>File</TableHeadCell>
          <TableHeadCell>License</TableHeadCell>
          <TableHeadCell>Status</TableHeadCell>
        </TableRow>
      </TableHead>
      <TableBody>
        {rows.map((r) => (
          <TableRow key={r.name}>
            <TableCell>{r.name}</TableCell>
            <TableCell>{r.license}</TableCell>
            <TableCell>{r.status}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 24, width: 520 }}>
      {(["large", "medium", "small"] as TableSize[]).map((size) => (
        <div key={size}>
          <p style={{ fontSize: 12, color: "#616161", marginBottom: 4, textTransform: "capitalize" }}>{size}</p>
          <Table size={size}>
            <TableHead>
              <TableRow>
                <TableHeadCell>File</TableHeadCell>
                <TableHeadCell>License</TableHeadCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {rows.slice(0, 2).map((r) => (
                <TableRow key={r.name}>
                  <TableCell>{r.name}</TableCell>
                  <TableCell>{r.license}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      ))}
    </div>
  ),
};

export const Selectable: Story = {
  render: () => {
    const [selected, setSelected] = useState<string[]>([]);
    const allChecked = selected.length === rows.length;

    const toggleAll = (checked: boolean) =>
      setSelected(checked ? rows.map((r) => r.name) : []);
    const toggleOne = (name: string, checked: boolean) =>
      setSelected((prev) => (checked ? [...prev, name] : prev.filter((n) => n !== name)));

    return (
      <Table style={{ width: 520 }}>
        <TableHead>
          <TableRow>
            <TableHeadCell checkbox checked={allChecked} onCheckedChange={toggleAll}>
              File
            </TableHeadCell>
            <TableHeadCell>License</TableHeadCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map((r) => (
            <TableRow key={r.name}>
              <TableCell
                checkbox
                checked={selected.includes(r.name)}
                onCheckedChange={(c) => toggleOne(r.name, c)}
              >
                {r.name}
              </TableCell>
              <TableCell>{r.license}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    );
  },
};