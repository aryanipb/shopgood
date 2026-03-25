import {
  createOrderFromCart,
  getOrderById,
  getOrdersByUserId,
  getUserById
} from "../services/commerceStore.js";
import { HttpError } from "../utils/http.js";
import { validateAddressPayload } from "../utils/validation.js";

export async function getOrders(request, response) {
  response.json({
    orders: await getOrdersByUserId(request.user.sub)
  });
}

export async function checkout(request, response) {
  const profile = await getUserById(request.user.sub);
  const fallbackAddress = profile?.addresses?.[0];
  const shippingAddress = request.body.shippingAddress
    ? validateAddressPayload(request.body.shippingAddress)
    : fallbackAddress;

  if (!shippingAddress) {
    throw new HttpError(400, "Shipping address is required");
  }

  const order = await createOrderFromCart(request.user.sub, shippingAddress);

  response.status(201).json({
    message: "Fake checkout completed",
    order
  });
}

export async function getOrderDetail(request, response) {
  const order = await getOrderById(request.params.orderId, request.user);

  if (!order) {
    throw new HttpError(404, "Order not found");
  }

  response.json({ order });
}
