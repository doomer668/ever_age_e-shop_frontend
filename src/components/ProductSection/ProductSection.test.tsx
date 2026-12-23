import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ProductProvider } from "@/context/ProductContext";
import { products } from "@/data/products";
import { productApi } from "@/services/api";
import { ProductsSection } from "./ProductSection";

vi.mock("@/hooks/useScrollReveal", () => ({ useScrollReveal: () => ({ current: null }) }));

describe("ProductsSection", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("shows an error when products fail to load and recovers on retry", async () => {
    const getAll = vi
      .spyOn(productApi, "getAll")
      .mockRejectedValueOnce(new Error("Failed to fetch products: 500"))
      .mockResolvedValueOnce(products);

    render(
      <MemoryRouter>
        <ProductProvider>
          <ProductsSection />
        </ProductProvider>
      </MemoryRouter>
    );

    fireEvent.click(await screen.findByRole("button", { name: "Try again" }));

    expect(await screen.findByText(products[0].name)).toBeInTheDocument();
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
    expect(getAll).toHaveBeenCalledTimes(2);
  });
});
