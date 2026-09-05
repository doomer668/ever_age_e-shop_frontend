export type Product = {
  uuid: string;
  name: string;
  description: string;
  imageUrls: string[];
  price: number;
  status: string;
  quantity: number;
  color?: string;
  collection?: string;
};

export const products: Product[] = [
  {
    uuid: "local-product-one",
    name: "Ever Age One",
    description: "A local development product for working without the products API.",
    imageUrls: ["/products/product-one.jpg", "/products/product-one-alt1.jpg", "/products/product-one-alt2.jpg"],
    price: 2500,
    status: "ACTIVE",
    quantity: 10,
    collection: "Ever Age",
  },
  {
    uuid: "local-product-four",
    name: "Ever Age Four",
    description: "A local development product for working without the products API.",
    imageUrls: ["/products/product-four.jpg"],
    price: 3200,
    status: "ACTIVE",
    quantity: 8,
    collection: "Ever Age",
  },
];
