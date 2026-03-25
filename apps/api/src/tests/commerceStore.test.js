import test from "node:test";
import assert from "node:assert/strict";
import bcrypt from "bcryptjs";
import { HttpError } from "../utils/http.js";
import {
  addCartItem,
  createOrderFromCart,
  createUser,
  getCartByUserId
} from "../services/commerceStore.js";

test("commerce store rejects adding unknown products to cart", async () => {
  const passwordHash = await bcrypt.hash("demo12345", 1);
  const user = await createUser({
    name: "Cart Guard User",
    email: `cart-guard-${Date.now()}@shopgood.app`,
    passwordHash
  });

  await assert.rejects(
    () => addCartItem(user.id, "missing-product", 1),
    (error) => error instanceof HttpError && error.status === 404
  );
});

test("commerce store rejects checkout for empty carts", async () => {
  const passwordHash = await bcrypt.hash("demo12345", 1);
  const user = await createUser({
    name: "Empty Cart User",
    email: `empty-cart-${Date.now()}@shopgood.app`,
    passwordHash
  });

  const cart = await getCartByUserId(user.id);
  assert.equal(cart.length, 0);

  await assert.rejects(
    () =>
      createOrderFromCart(user.id, {
        fullName: "Empty Cart User",
        line1: "1 Test Street",
        city: "Bengaluru",
        state: "Karnataka",
        postalCode: "560001",
        country: "India"
      }),
    (error) => error instanceof HttpError && error.status === 400
  );
});
