import React from "react";
import { Link } from "react-router-dom";
import { useProducts } from "@/context/productContextDef";
import type { Product } from "@/data/products";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import "./ProductSection.css";

export const ProductsSection: React.FC = () => {
  const { products, loadProducts } = useProducts();
  const sectionRef = useScrollReveal<HTMLElement>({ preset: "fadeUp" });
  const titleRef = useScrollReveal<HTMLHeadingElement>({ preset: "fadeUp", delay: 0.1 });
  const gridRef = useScrollReveal<HTMLDivElement>({
    preset: "fadeUp",
    staggerSelector: ".product-card",
    stagger: 0.1,
    delay: 0.2,
  });

  React.useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  return (
    <section id="products" className="products-section" ref={sectionRef}>
      <div className="products-inner">
        <h2 className="products-title" ref={titleRef}>Products</h2>
        <div className="products-grid" ref={gridRef}>
          {products.map((p: Product) => (
            <Link to={`/product/${p.uuid}`} key={p.uuid} className="product-card">
              <div
                className="product-thumb"
                style={{ backgroundImage: `url(${p.imageUrls?.[0] ?? ""})` }}
              />
              <div className="product-body">
                <div className="product-name">{p.name}</div>
                <div className="product-price">{p.price.toFixed(2)} ₽</div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};
