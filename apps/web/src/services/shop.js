import { apiFetch } from "./api";

export function fetchCart() {
  return apiFetch("/cart");
}

export function addToCart(productId, quantity = 1) {
  return apiFetch("/cart", {
    method: "POST",
    body: JSON.stringify({ productId, quantity })
  });
}

export function updateCartItem(productId, quantity) {
  return apiFetch("/cart", {
    method: "PATCH",
    body: JSON.stringify({ productId, quantity })
  });
}

export function removeCartItem(productId) {
  return apiFetch(`/cart/${productId}`, {
    method: "DELETE"
  });
}

export function fetchWishlist() {
  return apiFetch("/cart/wishlist");
}

export function toggleWishlist(productId) {
  return apiFetch("/cart/wishlist/toggle", {
    method: "POST",
    body: JSON.stringify({ productId })
  });
}

export function fetchOrders() {
  return apiFetch("/orders");
}

export function fetchOrder(orderId) {
  return apiFetch(`/orders/${orderId}`);
}

export function checkout(shippingAddress) {
  return apiFetch("/orders/checkout", {
    method: "POST",
    body: JSON.stringify({ shippingAddress })
  });
}
