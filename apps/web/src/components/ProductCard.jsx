import { Link } from "react-router-dom";

export function ProductCard({ product }) {
  const discount = Math.round(
    ((product.originalPrice - product.price) / product.originalPrice) * 100
  );

  return (
    <article className="product-card">
      <span className="product-badge">{product.badge}</span>
      <div className="product-image" aria-hidden="true">
        {product.name
          .split(" ")
          .slice(0, 2)
          .join(" ")}
      </div>
      <p className="product-category">{product.category}</p>
      <h3>
        <Link to={`/product/${product.id}`}>{product.name}</Link>
      </h3>
      <p className="product-rating">
        {product.rating} rating • {product.reviews} reviews
      </p>
      <div className="product-pricing">
        <strong>${product.price.toFixed(2)}</strong>
        <span>${product.originalPrice.toFixed(2)}</span>
        <em>{discount}% off</em>
      </div>
      {product.actionSlot || (
        <Link className="product-card-link-button" to={`/product/${product.id}`}>
          View details
        </Link>
      )}
    </article>
  );
}
