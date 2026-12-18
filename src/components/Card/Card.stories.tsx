/* @ds-generated 4650abfccde1267b — `pnpm ds:gen` created this file.
   Figma: Card (5:472)
   Direct edits will conflict on next generation. */
import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { fn } from "@storybook/test";
import { Card } from "./Card";

const FIGMA_URL =
  "https://www.figma.com/design/mWymAvVNjdUEDi6aAaF87b/24086336d-Airbnb?node-id=5-472";

const meta = {
  title: "Components/Card",
  component: Card,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
    docs: { description: { component: "A surface that groups related content. For listing cards, use image, title, location, price, and rating props." } },
  },
  args: {
    onClick: fn(),
  },
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Generic container card with children */
export const Default: Story = {
  args: {
    children: "Card content",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-card")).toBeInTheDocument();
  },
};

/** Listing card with placeholder image (no real photo) */
export const ListingPlaceholder: Story = {
  args: {
    title: "Kalani's guesthouse TAHAA",
    location: "Geomun-dong, South Korea",
    price: "$440/night",
    rating: 4.9,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-card")).toBeInTheDocument();
  },
};

/** Listing card with image URL */
export const ListingWithImage: Story = {
  args: {
    image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&h=300&fit=crop",
    title: "Cozy Mountain Cabin",
    location: "Aspen, Colorado",
    price: "$250/night",
    rating: 4.8,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-card")).toBeInTheDocument();
  },
};

/** Multiple listing cards in a grid (for Home page) */
export const ListingGrid: Story = {
  render: (args) => (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "24px", maxWidth: "960px" }}>
      <Card {...args} title="Kalani's guesthouse TAHAA" location="Geomun-dong, South Korea" price="$440/night" rating={4.9} />
      <Card {...args} title="Beachfront Villa" location="Bali, Indonesia" price="$320/night" rating={4.7} />
      <Card {...args} title="Mountain Retreat" location="Aspen, Colorado" price="$250/night" rating={4.8} />
      <Card {...args} title="City Loft" location="Tokyo, Japan" price="$180/night" rating={4.6} />
      <Card {...args} title="Desert Oasis" location="Sedona, Arizona" price="$290/night" rating={4.9} />
      <Card {...args} title="Lakeside Cabin" location="Lake Tahoe, California" price="$220/night" rating={4.5} />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const cards = canvas.getAllByTestId("ds-card");
    await expect(cards).toHaveLength(6);
  },
};
