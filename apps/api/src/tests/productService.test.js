import test from "node:test";
import assert from "node:assert/strict";
import {
  createProduct,
  deleteProduct,
  findProductById,
  listProducts,
  updateProduct
} from "../services/productService.js";

test("product service creates, updates, lists, and deletes products in fallback mode", async () => {
  const created = await createProduct({
    name: "Test Launch Speaker",
    category: "Electronics",
    brand: "SoundForge",
    price: 199.99,
    originalPrice: 249.99,
    rating: 4.5,
    reviews: 12,
    badge: "Featured",
    description: "Portable speaker for test coverage"
  });

  assert.ok(created.id);

  const found = await findProductById(created.id);
  assert.equal(found?.name, "Test Launch Speaker");

  const updated = await updateProduct(created.id, {
    price: 189.99,
    badge: "Updated"
  });

  assert.equal(updated?.price, 189.99);
  assert.equal(updated?.badge, "Updated");

  const listed = await listProducts({ q: "speaker", category: "all", sort: "price-asc" });
  assert.ok(listed.products.some((product) => product.id === created.id));

  const deleted = await deleteProduct(created.id);
  assert.equal(deleted?.id, created.id);

  const missing = await findProductById(created.id);
  assert.equal(missing, undefined);
});
