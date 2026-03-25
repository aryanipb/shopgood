import { useEffect, useState } from "react";
import { CatalogFilters } from "../components/CatalogFilters";
import { CatalogShowcase } from "../components/CatalogShowcase";
import { fetchCatalog } from "../services/catalog";
import { addToCart, toggleWishlist } from "../services/shop";

export function CatalogPage({ isAuthenticated }) {
  const [query, setQuery] = useState({
    q: "",
    category: "all",
    sort: "featured"
  });
  const [results, setResults] = useState({
    products: [],
    total: 0,
    availableCategories: []
  });
  const [feedback, setFeedback] = useState("");

  useEffect(() => {
    let active = true;
    fetchCatalog(query).then((data) => {
      if (active) {
        setResults(data);
      }
    });

    return () => {
      active = false;
    };
  }, [query]);

  async function handleAddToCart(productId) {
    if (!isAuthenticated) {
      setFeedback("Login with the demo account to use cart and wishlist.");
      return;
    }

    try {
      await addToCart(productId, 1);
      setFeedback("Added to cart.");
    } catch (error) {
      setFeedback(error.message);
    }
  }

  async function handleToggleWishlist(productId) {
    if (!isAuthenticated) {
      setFeedback("Login with the demo account to use cart and wishlist.");
      return;
    }

    try {
      await toggleWishlist(productId);
      setFeedback("Wishlist updated.");
    } catch (error) {
      setFeedback(error.message);
    }
  }

  return (
    <main>
      <section className="info-strip page-header">
        <div>
          <p className="eyebrow">Catalog</p>
          <h2>Search and browse the launch inventory.</h2>
        </div>
        <p>
          MVP catalog browsing is live with category filters, search, and sorting. Cart
          and wishlist actions use authenticated starter APIs.
        </p>
      </section>

      <CatalogFilters
        search={query.q}
        category={query.category}
        sort={query.sort}
        availableCategories={results.availableCategories}
        onSearchChange={(q) => setQuery((current) => ({ ...current, q }))}
        onCategoryChange={(category) => setQuery((current) => ({ ...current, category }))}
        onSortChange={(sort) => setQuery((current) => ({ ...current, sort }))}
      />

      {feedback ? <p className="feedback-banner">{feedback}</p> : null}

      <CatalogShowcase
        products={results.products.map((product) => ({
          ...product,
          actionSlot: (
            <div className="card-actions-inline">
              <button type="button" onClick={() => handleAddToCart(product.id)}>
                Add to cart
              </button>
              <button
                className="secondary-card-button"
                type="button"
                onClick={() => handleToggleWishlist(product.id)}
              >
                Wishlist
              </button>
            </div>
          )
        }))}
        total={results.total}
      />
    </main>
  );
}
