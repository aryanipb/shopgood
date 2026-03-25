import {
  addCartItem,
  getCartByUserId,
  getWishlistByUserId,
  removeCartItem,
  toggleWishlistProduct,
  updateCartItemQuantity
} from "../services/commerceStore.js";
import { HttpError } from "../utils/http.js";

export async function getCart(request, response) {
  const items = await getCartByUserId(request.user.sub);
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  response.json({
    items,
    subtotal
  });
}

export async function addToCart(request, response) {
  const { productId, quantity = 1 } = request.body;

  if (!productId) {
    throw new HttpError(400, "Product ID is required");
  }

  const items = await addCartItem(request.user.sub, productId, Number(quantity) || 1);
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  response.status(201).json({
    items,
    subtotal
  });
}

export async function updateCart(request, response) {
  const { productId, quantity } = request.body;

  if (!productId || quantity === undefined) {
    throw new HttpError(400, "Product ID and quantity are required");
  }

  const items = await updateCartItemQuantity(request.user.sub, productId, quantity);
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  response.json({
    items,
    subtotal
  });
}

export async function removeFromCart(request, response) {
  const items = await removeCartItem(request.user.sub, request.params.productId);
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  response.json({
    items,
    subtotal
  });
}

export async function getWishlist(request, response) {
  response.json({
    items: await getWishlistByUserId(request.user.sub)
  });
}

export async function toggleWishlist(request, response) {
  const { productId } = request.body;

  if (!productId) {
    throw new HttpError(400, "Product ID is required");
  }

  response.json({
    items: await toggleWishlistProduct(request.user.sub, productId)
  });
}
