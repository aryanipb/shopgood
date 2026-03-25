import { Link, useLocation } from "react-router-dom";

export function CheckoutSuccessPage() {
  const location = useLocation();
  const order = location.state?.order;

  if (!order) {
    return (
      <main>
        <section className="info-strip page-header">
          <div>
            <p className="eyebrow">Checkout</p>
            <h2>No completed order found.</h2>
          </div>
          <p>Return to the cart or orders page to continue.</p>
        </section>
      </main>
    );
  }

  return (
    <main>
      <section className="catalog-section success-shell">
        <p className="eyebrow">Order placed</p>
        <h2>Checkout completed successfully.</h2>
        <p className="success-copy">
          Order <strong>{order.id}</strong> is now in the system with status{" "}
          <strong>{order.status}</strong>.
        </p>
        <div className="stack-card">
          <p>Total: ${order.total.toFixed(2)}</p>
          <p>
            Ship to: {order.shippingAddress?.fullName}, {order.shippingAddress?.line1},{" "}
            {order.shippingAddress?.city}
          </p>
        </div>
        <div className="card-actions-inline">
          <Link className="primary-action" to={`/orders/${order.id}`}>
            View Order
          </Link>
          <Link className="secondary-action" to="/catalog">
            Continue Shopping
          </Link>
        </div>
      </section>
    </main>
  );
}
