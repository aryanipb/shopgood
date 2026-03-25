import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { fetchProduct } from "../services/catalog";
import { addToCart, toggleWishlist } from "../services/shop";

export function ProductDetailPage({ isAuthenticated }) {
  const { productId } = useParams();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [message, setMessage] = useState("");

  useEffect(() => {
    let active = true;

    fetchProduct(productId)
      .then((data) => {
        if (active) {
          setProduct(data.product);
        }
      })
      .catch((error) => {
        if (active) {
          setMessage(error.message);
        }
      });

    return () => {
      active = false;
    };
  }, [productId]);

  async function handleAddToCart() {
    if (!isAuthenticated) {
      setMessage("Login with the demo account to use cart and wishlist.");
      return;
    }

    try {
      await addToCart(product.id, quantity);
      setMessage("Added to cart.");
    } catch (error) {
      setMessage(error.message);
    }
  }

  async function handleWishlist() {
    if (!isAuthenticated) {
      setMessage("Login with the demo account to use cart and wishlist.");
      return;
    }

    try {
      await toggleWishlist(product.id);
      setMessage("Wishlist updated.");
    } catch (error) {
      setMessage(error.message);
    }
  }

  if (!product) {
    return (
      <main>
        <section className="info-strip page-header">
          <div>
            <p className="eyebrow">Product</p>
            <h2>{message || "Loading product details..."}</h2>
          </div>
        </section>
      </main>
    );
  }

  const discount = Math.round(
    ((product.originalPrice - product.price) / product.originalPrice) * 100
  );

  return (
    <main>
      <section className="catalog-section product-detail-shell">
        <div className="product-detail-image" aria-hidden="true">
          {product.name.split(" ").slice(0, 2).join(" ")}
        </div>

        <div className="product-detail-copy">
          <p className="eyebrow">{product.category}</p>
          <h2>{product.name}</h2>
          <p className="product-rating">
            {product.rating} rating • {product.reviews} reviews • {product.brand}
          </p>
          <p className="product-detail-description">{product.description}</p>
          <div className="product-pricing product-pricing-large">
            <strong>${product.price.toFixed(2)}</strong>
            <span>${product.originalPrice.toFixed(2)}</span>
            <em>{discount}% off</em>
          </div>

          <div className="detail-actions-row">
            <label className="quantity-control">
              <span>Quantity</span>
              <select
                value={quantity}
                onChange={(event) => setQuantity(Number(event.target.value))}
              >
                {[1, 2, 3, 4].map((count) => (
                  <option key={count} value={count}>
                    {count}
                  </option>
                ))}
              </select>
            </label>
            <button type="button" onClick={handleAddToCart}>
              Add to cart
            </button>
            <button className="secondary-card-button" type="button" onClick={handleWishlist}>
              Wishlist
            </button>
          </div>

          {message ? <p className="feedback-banner">{message}</p> : null}
          <Link className="text-link" to="/catalog">
            Back to catalog
          </Link>
        </div>
      </section>
    </main>
  );
}
