import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useProducts } from "@/context/productContextDef";
import type { Product } from "@/data/products";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import "./Collections.css";

interface CollectionGroup {
  name: string;
  img: string;
}

export default function Collections() {
  const { products, error } = useProducts();
  const [activeCollection, setActiveCollection] = useState<string | null>(null);

  const titleRef = useScrollReveal<HTMLHeadingElement>({ preset: "fadeUp", delay: 0.1 });
  const listRef = useScrollReveal<HTMLDivElement>({
    preset: "scaleUp",
    staggerSelector: ".collection-card",
    stagger: 0.1,
    delay: 0.2,
  });

  const collections = useMemo<CollectionGroup[]>(() => {
    const groups = products.reduce<Record<string, string[]>>((acc, p: Product) => {
      if (!p.collection) return acc;
      (acc[p.collection] ||= []).push(p.imageUrls?.[0] ?? "/placeholder.png");
      return acc;
    }, {});
    return Object.entries(groups).map(([name, imgs]) => ({ name, img: imgs[0] }));
  }, [products]);

  const toggle = (name: string) =>
    setActiveCollection((prev) => (prev === name ? null : name));

  const activeProducts = activeCollection
    ? products.filter((p: Product) => p.collection === activeCollection)
    : [];

  // The products section below shows the error; an empty Collections block would only look broken
  if (error) return null;

  return (
    <section className="collections-section" aria-label="Collections">
      <h2 className="collections-title" ref={titleRef}>Collections</h2>

      <div className="collections-layout">
        <div className="collections-list" role="list" ref={listRef}>
          {collections.map((c) => {
            const isActive = c.name === activeCollection;
            return (
              <div key={c.name} role="listitem" className="collection-block">
                <button
                  className={`collection-card ${isActive ? "active" : ""}`}
                  onClick={() => toggle(c.name)}
                  aria-expanded={isActive}
                  aria-label={`Toggle collection ${c.name}`}
                >
                  <img className="collection-image" src={c.img} alt="" />
                  <span className="collection-name">{c.name}</span>
                </button>
              </div>
            );
          })}
        </div>

        {activeCollection && (
          <div className="collection-products" aria-label={`Products in ${activeCollection}`}>
            {activeProducts.map((p: Product) => (
              <Link key={p.uuid} to={`/product/${p.uuid}`} className="collection-product">
                <img
                  className="collection-product-image"
                  src={p.imageUrls?.[0] ?? "/placeholder.png"}
                  alt=""
                />
                <span className="collection-product-name">{p.name}</span>
                <span className="collection-product-price">{Number(p.price).toFixed(2)} CZK</span>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
