import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { fetchProfile } from "../services/account";
import { checkout, fetchCart, removeCartItem, updateCartItem } from "../services/shop";

const defaultAddress = {
  fullName: "",
  line1: "",
  city: "",
  state: "",
  postalCode: "",
  country: "India"
};

export function CartPage({ isAuthenticated }) {
  const navigate = useNavigate();
  const [cart, setCart] = useState({ items: [], subtotal: 0 });
  const [shippingAddress, setShippingAddress] = useState(defaultAddress);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!isAuthenticated) {
      return;
    }

    Promise.all([fetchCart(), fetchProfile()])
      .then(([cartData, profileData]) => {
        setCart(cartData);
        const address = profileData.user?.addresses?.[0];

        if (address) {
          setShippingAddress({
            fullName: address.fullName || "",
            line1: address.line1 || "",
            city: address.city || "",
            state: address.state || "",
            postalCode: address.postalCode || "",
            country: address.country || "India"
          });
        }
      })
      .catch((error) => setMessage(error.message));
  }, [isAuthenticated]);

  async function handleCheckout() {
    try {
      const result = await checkout(shippingAddress);
      setCart({ items: [], subtotal: 0 });
      navigate("/checkout/success", {
        state: {
          order: result.order
        }
      });
    } catch (error) {
      setMessage(error.message);
    }
  }

  async function handleQuantityChange(productId, quantity) {
    try {
      const result = await updateCartItem(productId, quantity);
      setCart(result);
    } catch (error) {
      setMessage(error.message);
    }
  }

  async function handleRemove(productId) {
    try {
      const result = await removeCartItem(productId);
      setCart(result);
    } catch (error) {
      setMessage(error.message);
    }
  }

  if (!isAuthenticated) {
    return (
      <main>
        <section className="info-strip page-header">
          <div>
            <p className="eyebrow">Cart</p>
            <h2>Login required for cart access.</h2>
          </div>
          <p>Use the demo credentials on the account page to access cart and checkout.</p>
        </section>
      </main>
    );
  }

  return (
    <main>
      <section className="info-strip page-header">
        <div>
          <p className="eyebrow">Cart</p>
          <h2>Review items before checkout.</h2>
        </div>
        <p>Subtotal: ${cart.subtotal.toFixed(2)}</p>
      </section>

      <section className="catalog-section">
        {cart.items.length ? (
          <div className="stack-list">
            {cart.items.map((item) => (
              <article key={item.productId} className="stack-card">
                <div className="stack-card-heading">
                  <h3>{item.name}</h3>
                  <button
                    className="secondary-card-button"
                    type="button"
                    onClick={() => handleRemove(item.productId)}
                  >
                    Remove
                  </button>
                </div>
                <div className="cart-row">
                  <p>${item.price.toFixed(2)}</p>
                  <label className="quantity-control compact">
                    <span>Qty</span>
                    <select
                      value={item.quantity}
                      onChange={(event) =>
                        handleQuantityChange(item.productId, Number(event.target.value))
                      }
                    >
                      {[1, 2, 3, 4, 5].map((count) => (
                        <option key={count} value={count}>
                          {count}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <p className="section-meta">Cart is empty.</p>
        )}

        <button type="button" onClick={handleCheckout} disabled={!cart.items.length}>
          Place Order
        </button>
        {message ? <p className="feedback-banner">{message}</p> : null}
      </section>

      <section className="catalog-section auth-form">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Checkout</p>
            <h2>Shipping address</h2>
          </div>
          <p className="section-meta">Prefilled from your saved profile when available.</p>
        </div>
        <input
          value={shippingAddress.fullName}
          onChange={(event) =>
            setShippingAddress((current) => ({ ...current, fullName: event.target.value }))
          }
          placeholder="Full name"
          type="text"
        />
        <input
          value={shippingAddress.line1}
          onChange={(event) =>
            setShippingAddress((current) => ({ ...current, line1: event.target.value }))
          }
          placeholder="Address line"
          type="text"
        />
        <input
          value={shippingAddress.city}
          onChange={(event) =>
            setShippingAddress((current) => ({ ...current, city: event.target.value }))
          }
          placeholder="City"
          type="text"
        />
        <input
          value={shippingAddress.state}
          onChange={(event) =>
            setShippingAddress((current) => ({ ...current, state: event.target.value }))
          }
          placeholder="State"
          type="text"
        />
        <input
          value={shippingAddress.postalCode}
          onChange={(event) =>
            setShippingAddress((current) => ({ ...current, postalCode: event.target.value }))
          }
          placeholder="Postal code"
          type="text"
        />
        <input
          value={shippingAddress.country}
          onChange={(event) =>
            setShippingAddress((current) => ({ ...current, country: event.target.value }))
          }
          placeholder="Country"
          type="text"
        />
      </section>
    </main>
  );
}
