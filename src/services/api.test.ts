import { afterEach, describe, expect, it, vi } from "vitest";
import { products } from "../data/products";
import { productApi } from "./api";

describe("productApi fallback", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("returns local products when the product list API is unavailable", async () => {
    vi.spyOn(console, "warn").mockImplementation(() => undefined);
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("Network unavailable")));

    await expect(productApi.getAll()).resolves.toEqual(products);
  });

  it("returns a local product when its detail API is unavailable", async () => {
    const localProduct = products[0];
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("Network unavailable")));

    await expect(productApi.getById(localProduct.uuid)).resolves.toEqual(localProduct);
  });
});
