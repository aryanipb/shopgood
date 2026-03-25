import { useEffect, useState } from "react";
import {
  createAdminProduct,
  deleteAdminProduct,
  fetchAdminOrders,
  fetchAdminProducts,
  fetchAdminSummary,
  fetchAdminUsers,
  updateAdminOrderStatus,
  updateAdminProduct
} from "../services/account";

const initialProductForm = {
  name: "",
  category: "",
  brand: "",
  price: "",
  originalPrice: "",
  rating: "4.2",
  reviews: "0",
  badge: "Featured",
  description: ""
};

export function AdminPage({ user }) {
  const [summary, setSummary] = useState(null);
  const [users, setUsers] = useState([]);
  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState([]);
  const [productForm, setProductForm] = useState(initialProductForm);
  const [editingProductId, setEditingProductId] = useState(null);
  const [message, setMessage] = useState("");

  async function loadAdminData() {
    const [summaryData, usersData, ordersData, productsData] = await Promise.all([
      fetchAdminSummary(),
      fetchAdminUsers(),
      fetchAdminOrders(),
      fetchAdminProducts()
    ]);

    setSummary(summaryData.summary);
    setUsers(usersData.users);
    setOrders(ordersData.orders);
    setProducts(productsData.products);
  }

  useEffect(() => {
    if (user?.role !== "admin") {
      return;
    }

    loadAdminData().catch((error) => setMessage(error.message));
  }, [user]);

  async function handleSubmitProduct(event) {
    event.preventDefault();

    try {
      if (editingProductId) {
        await updateAdminProduct(editingProductId, productForm);
        setMessage("Product updated.");
      } else {
        await createAdminProduct(productForm);
        setMessage("Product created.");
      }

      setProductForm(initialProductForm);
      setEditingProductId(null);
      await loadAdminData();
    } catch (error) {
      setMessage(error.message);
    }
  }

  async function handleDeleteProduct(productId) {
    try {
      await deleteAdminProduct(productId);
      setMessage("Product deleted.");
      if (editingProductId === productId) {
        setEditingProductId(null);
        setProductForm(initialProductForm);
      }
      await loadAdminData();
    } catch (error) {
      setMessage(error.message);
    }
  }

  async function handleStatusChange(orderId, status) {
    try {
      await updateAdminOrderStatus(orderId, status);
      setMessage("Order status updated.");
      await loadAdminData();
    } catch (error) {
      setMessage(error.message);
    }
  }

  function handleEditProduct(product) {
    setEditingProductId(product.id);
    setProductForm({
      name: product.name,
      category: product.category,
      brand: product.brand,
      price: String(product.price),
      originalPrice: String(product.originalPrice),
      rating: String(product.rating),
      reviews: String(product.reviews),
      badge: product.badge,
      description: product.description
    });
  }

  if (user?.role !== "admin") {
    return (
      <main>
        <section className="info-strip page-header">
          <div>
            <p className="eyebrow">Admin</p>
            <h2>Admin access required.</h2>
          </div>
          <p>Demo admin login: `admin@shopgood.app` / `demo12345`</p>
        </section>
      </main>
    );
  }

  return (
    <main>
      <section className="info-strip page-header">
        <div>
          <p className="eyebrow">Admin</p>
          <h2>Operations dashboard.</h2>
        </div>
        <p>Product management and order status controls are now active in the MVP.</p>
      </section>

      {message ? <p className="feedback-banner">{message}</p> : null}

      {summary ? (
        <section className="stats-grid">
          <article className="stack-card">
            <h3>{summary.users}</h3>
            <p>Users</p>
          </article>
          <article className="stack-card">
            <h3>{summary.orders}</h3>
            <p>Orders</p>
          </article>
          <article className="stack-card">
            <h3>{summary.carts}</h3>
            <p>Active carts</p>
          </article>
          <article className="stack-card">
            <h3>{summary.products}</h3>
            <p>Catalog products</p>
          </article>
        </section>
      ) : null}

      <section className="auth-grid">
        <form className="catalog-section auth-form" onSubmit={handleSubmitProduct}>
          <div className="section-heading">
            <div>
              <p className="eyebrow">Product Editor</p>
              <h2>{editingProductId ? "Edit product" : "Create product"}</h2>
            </div>
          </div>
          <input value={productForm.name} onChange={(event) => setProductForm((current) => ({ ...current, name: event.target.value }))} placeholder="Product name" type="text" />
          <input value={productForm.category} onChange={(event) => setProductForm((current) => ({ ...current, category: event.target.value }))} placeholder="Category" type="text" />
          <input value={productForm.brand} onChange={(event) => setProductForm((current) => ({ ...current, brand: event.target.value }))} placeholder="Brand" type="text" />
          <input value={productForm.price} onChange={(event) => setProductForm((current) => ({ ...current, price: event.target.value }))} placeholder="Price" type="number" step="0.01" />
          <input value={productForm.originalPrice} onChange={(event) => setProductForm((current) => ({ ...current, originalPrice: event.target.value }))} placeholder="Original price" type="number" step="0.01" />
          <input value={productForm.rating} onChange={(event) => setProductForm((current) => ({ ...current, rating: event.target.value }))} placeholder="Rating" type="number" step="0.1" />
          <input value={productForm.reviews} onChange={(event) => setProductForm((current) => ({ ...current, reviews: event.target.value }))} placeholder="Reviews" type="number" />
          <input value={productForm.badge} onChange={(event) => setProductForm((current) => ({ ...current, badge: event.target.value }))} placeholder="Badge" type="text" />
          <textarea value={productForm.description} onChange={(event) => setProductForm((current) => ({ ...current, description: event.target.value }))} placeholder="Description" rows="4" />
          <div className="card-actions-inline">
            <button type="submit">{editingProductId ? "Save Product" : "Create Product"}</button>
            {editingProductId ? (
              <button
                className="secondary-card-button"
                type="button"
                onClick={() => {
                  setEditingProductId(null);
                  setProductForm(initialProductForm);
                }}
              >
                Cancel
              </button>
            ) : null}
          </div>
        </form>

        <section className="catalog-section">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Users</p>
              <h2>Customer and admin accounts</h2>
            </div>
          </div>
          <div className="stack-list">
            {users.map((entry) => (
              <article key={entry.id} className="stack-card">
                <div className="stack-card-heading">
                  <h3>{entry.name}</h3>
                  <span>{entry.role}</span>
                </div>
                <p>{entry.email}</p>
              </article>
            ))}
          </div>
        </section>
      </section>

      <section className="catalog-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Products</p>
            <h2>Managed catalog inventory</h2>
          </div>
        </div>
        <div className="stack-list">
          {products.map((product) => (
            <article key={product.id} className="stack-card">
              <div className="stack-card-heading">
                <h3>{product.name}</h3>
                <span>{product.category}</span>
              </div>
              <p>${product.price.toFixed(2)}</p>
              <div className="card-actions-inline">
                <button type="button" onClick={() => handleEditProduct(product)}>
                  Edit
                </button>
                <button
                  className="secondary-card-button"
                  type="button"
                  onClick={() => handleDeleteProduct(product.id)}
                >
                  Delete
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="catalog-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Orders</p>
            <h2>Recent commerce activity</h2>
          </div>
        </div>
        <div className="stack-list">
          {orders.map((order) => (
            <article key={order.id} className="stack-card">
              <div className="stack-card-heading">
                <h3>{order.id}</h3>
                <span>${order.total.toFixed(2)}</span>
              </div>
              <div className="card-actions-inline">
                <select
                  className="status-select"
                  value={order.status}
                  onChange={(event) => handleStatusChange(order.id, event.target.value)}
                >
                  {["pending", "confirmed", "packed", "shipped", "delivered"].map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
