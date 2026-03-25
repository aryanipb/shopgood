import { apiFetch } from "./api";

export function fetchProfile() {
  return apiFetch("/users/me");
}

export function saveAddress(address) {
  return apiFetch("/users/me/addresses", {
    method: "POST",
    body: JSON.stringify(address)
  });
}

export function fetchAdminSummary() {
  return apiFetch("/admin/summary");
}

export function fetchAdminUsers() {
  return apiFetch("/admin/users");
}

export function fetchAdminOrders() {
  return apiFetch("/admin/orders");
}

export function updateAdminOrderStatus(orderId, status) {
  return apiFetch(`/admin/orders/${orderId}`, {
    method: "PATCH",
    body: JSON.stringify({ status })
  });
}

export function fetchAdminProducts() {
  return apiFetch("/admin/products");
}

export function createAdminProduct(payload) {
  return apiFetch("/admin/products", {
    method: "POST",
    body: JSON.stringify(payload)
  });
}

export function updateAdminProduct(productId, payload) {
  return apiFetch(`/admin/products/${productId}`, {
    method: "PATCH",
    body: JSON.stringify(payload)
  });
}

export function deleteAdminProduct(productId) {
  return apiFetch(`/admin/products/${productId}`, {
    method: "DELETE"
  });
}
