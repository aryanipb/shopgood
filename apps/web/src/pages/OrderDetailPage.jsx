import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { fetchOrder } from "../services/shop";

export function OrderDetailPage({ isAuthenticated }) {
  const { orderId } = useParams();
  const [order, setOrder] = useState(null);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!isAuthenticated) {
      return;
    }

    fetchOrder(orderId)
      .then((data) => setOrder(data.order))
      .catch((error) => setMessage(error.message));
  }, [isAuthenticated, orderId]);

  if (!isAuthenticated) {
    return (
      <main>
        <section className="info-strip page-header">
          <div>
            <p className="eyebrow">Order Detail</p>
            <h2>Login required for order detail.</h2>
          </div>
        </section>
      </main>
    );
  }

  if (!order) {
    return (
      <main>
        <section className="info-strip page-header">
          <div>
            <p className="eyebrow">Order Detail</p>
            <h2>{message || "Loading order..."}</h2>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main>
      <section className="info-strip page-header">
        <div>
          <p className="eyebrow">Order Detail</p>
          <h2>{order.id}</h2>
        </div>
        <p>{order.status}</p>
      </section>

      <section className="auth-grid">
        <section className="catalog-section">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Items</p>
              <h2>Purchased products</h2>
            </div>
          </div>
          <div className="stack-list">
            {order.items.map((item) => (
              <article key={item.productId} className="stack-card">
                <div className="stack-card-heading">
                  <h3>{item.name}</h3>
                  <span>Qty {item.quantity}</span>
                </div>
                <p>${item.price.toFixed(2)}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="catalog-section">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Shipping</p>
              <h2>Delivery address</h2>
            </div>
          </div>
          <div className="stack-card">
            <p>{order.shippingAddress?.fullName}</p>
            <p>{order.shippingAddress?.line1}</p>
            <p>
              {order.shippingAddress?.city}, {order.shippingAddress?.state}
            </p>
            <p>
              {order.shippingAddress?.postalCode}, {order.shippingAddress?.country}
            </p>
            <p>Total: ${order.total.toFixed(2)}</p>
          </div>
        </section>
      </section>
    </main>
  );
}
