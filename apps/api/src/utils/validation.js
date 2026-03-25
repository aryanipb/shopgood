import { HttpError } from "./http.js";

function requiredString(value, fieldName) {
  if (!value || !String(value).trim()) {
    throw new HttpError(400, `${fieldName} is required`);
  }

  return String(value).trim();
}

function positiveNumber(value, fieldName) {
  const parsed = Number(value);

  if (!Number.isFinite(parsed) || parsed <= 0) {
    throw new HttpError(400, `${fieldName} must be a positive number`);
  }

  return parsed;
}

export function validateAuthPayload(payload, mode) {
  const email = requiredString(payload.email, "Email").toLowerCase();
  const password = requiredString(payload.password, "Password");

  if (mode === "register") {
    const name = requiredString(payload.name, "Name");
    if (password.length < 8) {
      throw new HttpError(400, "Password must be at least 8 characters");
    }

    return { name, email, password };
  }

  return { email, password };
}

export function validateAddressPayload(payload) {
  return {
    fullName: requiredString(payload.fullName, "Full name"),
    line1: requiredString(payload.line1, "Address line"),
    city: requiredString(payload.city, "City"),
    state: requiredString(payload.state, "State"),
    postalCode: requiredString(payload.postalCode, "Postal code"),
    country: requiredString(payload.country, "Country")
  };
}

export function validateProductPayload(payload, partial = false) {
  const base = {};

  if (!partial || payload.name !== undefined) {
    base.name = requiredString(payload.name, "Name");
  }
  if (!partial || payload.category !== undefined) {
    base.category = requiredString(payload.category, "Category");
  }
  if (!partial || payload.brand !== undefined) {
    base.brand = requiredString(payload.brand, "Brand");
  }
  if (!partial || payload.description !== undefined) {
    base.description = requiredString(payload.description, "Description");
  }
  if (!partial || payload.price !== undefined) {
    base.price = positiveNumber(payload.price, "Price");
  }
  if (!partial || payload.originalPrice !== undefined) {
    base.originalPrice = positiveNumber(payload.originalPrice, "Original price");
  }
  if (payload.rating !== undefined) {
    base.rating = Number(payload.rating);
  }
  if (payload.reviews !== undefined) {
    base.reviews = Math.max(0, Number(payload.reviews) || 0);
  }
  if (payload.badge !== undefined) {
    base.badge = requiredString(payload.badge, "Badge");
  }

  return base;
}

export function validateOrderStatus(status) {
  const allowed = ["pending", "confirmed", "packed", "shipped", "delivered"];

  if (!allowed.includes(status)) {
    throw new HttpError(400, "Invalid order status");
  }

  return status;
}
