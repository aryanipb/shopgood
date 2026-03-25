import { ProductCard } from "./ProductCard";

export function CatalogShowcase({ products, total }) {
  return (
    <section className="catalog-section">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Live catalog preview</p>
          <h2>Search-ready product grid</h2>
        </div>
        <p className="section-meta">{total} items in result</p>
      </div>

      <div className="product-grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
