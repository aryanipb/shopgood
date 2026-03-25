import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { fetchOrders } from "../services/shop";

export function OrdersPage({ isAuthenticated }) {
  const [orders, setOrders] = useState([]);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!isAuthenticated) {
      return;
    }

    fetchOrders()
      .then((data) => setOrders(data.orders))
      .catch((error) => setMessage(error.message));
  }, [isAuthenticated]);

  if (!isAuthenticated) {
    return (
      <main>
        <section className="info-strip page-header">
          <div>
            <p className="eyebrow">Orders</p>
            <h2>Login required for order history.</h2>
          </div>
          <p>Use the demo credentials on the account page to view fake orders.</p>
        </section>
      </main>
    );
  }

  return (
    <main>
      <section className="info-strip page-header">
        <div>
          <p className="eyebrow">Orders</p>
          <h2>Starter order history flow.</h2>
        </div>
        <p>{orders.length} orders found</p>
      </section>

      {message ? <p className="feedback-banner">{message}</p> : null}

      <section className="catalog-section">
        <div className="stack-list">
          {orders.map((order) => (
            <article key={order.id} className="stack-card">
              <div className="stack-card-heading">
                <h3>
                  <Link to={`/orders/${order.id}`}>{order.id}</Link>
                </h3>
                <span>{order.status}</span>
              </div>
              <p>${order.total.toFixed(2)}</p>
              <p>{new Date(order.createdAt).toLocaleString()}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
