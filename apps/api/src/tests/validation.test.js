import test from "node:test";
import assert from "node:assert/strict";
import { HttpError } from "../utils/http.js";
import {
  validateAddressPayload,
  validateAuthPayload,
  validateOrderStatus,
  validateProductPayload
} from "../utils/validation.js";

test("validateAuthPayload accepts valid register payloads", () => {
  const payload = validateAuthPayload(
    {
      name: "Demo User",
      email: "DEMO@SHOPGOOD.APP",
      password: "demo12345"
    },
    "register"
  );

  assert.equal(payload.name, "Demo User");
  assert.equal(payload.email, "demo@shopgood.app");
});

test("validateAuthPayload rejects short passwords", () => {
  assert.throws(
    () =>
      validateAuthPayload(
        {
          name: "Demo User",
          email: "demo@shopgood.app",
          password: "short"
        },
        "register"
      ),
    HttpError
  );
});

test("validateAddressPayload requires all fields", () => {
  assert.throws(
    () =>
      validateAddressPayload({
        fullName: "Demo User",
        line1: "",
        city: "Bengaluru",
        state: "Karnataka",
        postalCode: "560001",
        country: "India"
      }),
    HttpError
  );
});

test("validateProductPayload normalizes numeric fields", () => {
  const payload = validateProductPayload({
    name: "Desk Lamp",
    category: "Home",
    brand: "Luma",
    price: "49.99",
    originalPrice: "79.99",
    description: "Warm light lamp"
  });

  assert.equal(payload.price, 49.99);
  assert.equal(payload.originalPrice, 79.99);
});

test("validateOrderStatus rejects unknown statuses", () => {
  assert.throws(() => validateOrderStatus("lost"), HttpError);
});
