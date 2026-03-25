import { ProductCard } from "./ProductCard";

export function CatalogSection({ products, source }) {
  return (
    <section className="catalog-section" id="catalog">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Featured products</p>
          <h2>Launch catalog</h2>
        </div>
        <p className="section-meta">
          Source: {source === "fallback" ? "frontend fallback data" : "backend API"}
        </p>
      </div>
      <div className="product-grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}

