import {
  getAdminOrders,
  getAdminSummary,
  getAdminUsers,
  updateOrderStatus
} from "../services/commerceStore.js";
import {
  createProduct,
  deleteProduct,
  getAdminProductsList,
  updateProduct
} from "../services/productService.js";
import { HttpError } from "../utils/http.js";
import { validateOrderStatus, validateProductPayload } from "../utils/validation.js";

export async function getSummary(_request, response) {
  response.json({
    summary: await getAdminSummary()
  });
}

export async function getUsers(_request, response) {
  response.json({
    users: await getAdminUsers()
  });
}

export async function getOrders(_request, response) {
  response.json({
    orders: await getAdminOrders()
  });
}

export async function getProducts(_request, response) {
  response.json({
    products: await getAdminProductsList()
  });
}

export async function createProductRecord(request, response) {
  const product = await createProduct(validateProductPayload(request.body));
  response.status(201).json({ product });
}

export async function updateProductRecord(request, response) {
  const product = await updateProduct(
    request.params.productId,
    validateProductPayload(request.body, true)
  );

  if (!product) {
    throw new HttpError(404, "Product not found");
  }

  response.json({ product });
}

export async function deleteProductRecord(request, response) {
  const product = await deleteProduct(request.params.productId);

  if (!product) {
    throw new HttpError(404, "Product not found");
  }

  response.json({ product });
}

export async function updateOrderStatusRecord(request, response) {
  const order = await updateOrderStatus(
    request.params.orderId,
    validateOrderStatus(request.body.status)
  );

  if (!order) {
    throw new HttpError(404, "Order not found");
  }

  response.json({ order });
}
