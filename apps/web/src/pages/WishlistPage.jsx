import { useEffect, useState } from "react";
import { ProductCard } from "../components/ProductCard";
import { fetchWishlist, toggleWishlist } from "../services/shop";

export function WishlistPage({ isAuthenticated }) {
  const [items, setItems] = useState([]);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!isAuthenticated) {
      return;
    }

    fetchWishlist()
      .then((data) => setItems(data.items))
      .catch((error) => setMessage(error.message));
  }, [isAuthenticated]);

  async function handleRemove(productId) {
    try {
      const data = await toggleWishlist(productId);
      setItems(data.items);
    } catch (error) {
      setMessage(error.message);
    }
  }

  if (!isAuthenticated) {
    return (
      <main>
        <section className="info-strip page-header">
          <div>
            <p className="eyebrow">Wishlist</p>
            <h2>Login required for wishlist access.</h2>
          </div>
          <p>Use the demo credentials on the account page to manage saved products.</p>
        </section>
      </main>
    );
  }

  return (
    <main>
      <section className="info-strip page-header">
        <div>
          <p className="eyebrow">Wishlist</p>
          <h2>Saved products for later.</h2>
        </div>
        <p>{items.length} items saved</p>
      </section>

      {message ? <p className="feedback-banner">{message}</p> : null}

      <section className="catalog-section">
        <div className="product-grid">
          {items.map((product) => (
            <div key={product.id}>
              <ProductCard product={product} />
              <button
                className="secondary-card-button full-width-button"
                type="button"
                onClick={() => handleRemove(product.id)}
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
