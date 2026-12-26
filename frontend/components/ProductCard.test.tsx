import { render, screen } from "@testing-library/react";
import ProductCard from "./ProductCard";
import type { Product } from "@/types";

// Render a plain <img> so the test doesn't depend on next/image configuration
vi.mock("next/image", () => ({
  default: ({ src, alt }: { src: string; alt: string }) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt={alt} />
  ),
}));

const product: Product = {
  id: 1,
  name: "Red Sneakers",
  slug: "red-sneakers",
  description: "Comfortable shoes",
  price: 4999,
  stock: 10,
  image: "https://picsum.photos/seed/1/600/600",
  category: { id: 1, name: "Shoes", slug: "shoes" },
};

describe("ProductCard", () => {
  it("shows the name, category and formatted price", () => {
    render(<ProductCard product={product} />);

    expect(screen.getByText("Red Sneakers")).toBeInTheDocument();
    expect(screen.getByText("Shoes")).toBeInTheDocument();
    expect(screen.getByText("$49.99")).toBeInTheDocument();
  });

  it("links to the product detail page", () => {
    render(<ProductCard product={product} />);

    expect(screen.getByRole("link")).toHaveAttribute(
      "href",
      "/products/red-sneakers",
    );
  });

  it("renders without an image or category", () => {
    render(
      <ProductCard
        product={{ ...product, image: null, category: undefined }}
      />,
    );

    expect(screen.getByText("Red Sneakers")).toBeInTheDocument();
  });
});
