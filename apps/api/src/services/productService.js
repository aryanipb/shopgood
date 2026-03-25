import mongoose from "mongoose";
import { Product } from "../models/Product.js";
import { featuredProducts } from "../seed/featuredProducts.js";

const productStore = [...featuredProducts];

function isDatabaseReady() {
  return mongoose.connection.readyState === 1;
}

function slugify(value) {
  return String(value)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function buildProduct(input, existing = {}) {
  return {
    id: existing.id || `sku-${slugify(input.name || "product")}-${Date.now()}`,
    slug: slugify(input.slug || input.name || existing.name || "product"),
    name: input.name ?? existing.name ?? "",
    category: input.category ?? existing.category ?? "",
    brand: input.brand ?? existing.brand ?? "",
    price: Number(input.price ?? existing.price ?? 0),
    originalPrice: Number(input.originalPrice ?? existing.originalPrice ?? 0),
    rating: Number(input.rating ?? existing.rating ?? 4.2),
    reviews: Number(input.reviews ?? existing.reviews ?? 0),
    badge: input.badge ?? existing.badge ?? "Featured",
    description: input.description ?? existing.description ?? ""
  };
}

async function ensureDatabaseSeedProducts() {
  if (!isDatabaseReady()) {
    return;
  }

  const count = await Product.countDocuments();
  if (count === 0) {
    await Product.insertMany(featuredProducts);
  }
}

function sortProducts(products, sort) {
  const sorted = [...products];

  if (sort === "price-asc") {
    sorted.sort((left, right) => left.price - right.price);
  } else if (sort === "price-desc") {
    sorted.sort((left, right) => right.price - left.price);
  } else if (sort === "rating-desc") {
    sorted.sort((left, right) => right.rating - left.rating);
  }

  return sorted;
}

function filterMemoryProducts({ q = "", category = "all", sort = "featured" }) {
  let products = [...productStore];

  if (q) {
    const searchTerm = String(q).toLowerCase();
    products = products.filter(
      (product) =>
        product.name.toLowerCase().includes(searchTerm) ||
        product.brand.toLowerCase().includes(searchTerm) ||
        product.category.toLowerCase().includes(searchTerm)
    );
  }

  if (category !== "all") {
    products = products.filter(
      (product) => product.category.toLowerCase() === String(category).toLowerCase()
    );
  }

  products = sortProducts(products, sort);

  return {
    products,
    total: products.length,
    availableCategories: [...new Set(productStore.map((product) => product.category))]
  };
}

export async function listProducts({ q = "", category = "all", sort = "featured" }) {
  if (isDatabaseReady()) {
    await ensureDatabaseSeedProducts();
    const query = {};

    if (q) {
      query.$or = [
        { name: { $regex: q, $options: "i" } },
        { brand: { $regex: q, $options: "i" } },
        { category: { $regex: q, $options: "i" } }
      ];
    }

    if (category !== "all") {
      query.category = new RegExp(`^${String(category)}$`, "i");
    }

    const products = sortProducts(await Product.find(query).lean(), sort);
    const categories = await Product.distinct("category");

    return {
      products,
      total: products.length,
      availableCategories: categories
    };
  }

  return filterMemoryProducts({ q, category, sort });
}

export async function getFeaturedProductsList() {
  if (isDatabaseReady()) {
    await ensureDatabaseSeedProducts();
    return Product.find().sort({ createdAt: 1 }).limit(4).lean();
  }

  return productStore.slice(0, 4);
}

export async function findProductById(productId) {
  if (isDatabaseReady()) {
    await ensureDatabaseSeedProducts();
    return Product.findOne({ id: productId }).lean();
  }

  return productStore.find((item) => item.id === productId);
}

export async function getAdminProductsList() {
  if (isDatabaseReady()) {
    await ensureDatabaseSeedProducts();
    return Product.find().sort({ createdAt: -1 }).lean();
  }

  return [...productStore];
}

export async function createProduct(input) {
  const product = buildProduct(input);

  if (isDatabaseReady()) {
    await ensureDatabaseSeedProducts();
    const created = await Product.create(product);
    return created.toObject();
  }

  productStore.unshift(product);
  return product;
}

export async function updateProduct(productId, input) {
  if (isDatabaseReady()) {
    await ensureDatabaseSeedProducts();
    const existing = await Product.findOne({ id: productId });
    if (!existing) {
      return null;
    }

    const updated = buildProduct(input, existing.toObject());
    Object.assign(existing, updated);
    await existing.save();
    return existing.toObject();
  }

  const index = productStore.findIndex((item) => item.id === productId);
  if (index === -1) {
    return null;
  }

  const updated = buildProduct(input, productStore[index]);
  productStore[index] = updated;
  return updated;
}

export async function deleteProduct(productId) {
  if (isDatabaseReady()) {
    await ensureDatabaseSeedProducts();
    const deleted = await Product.findOneAndDelete({ id: productId }).lean();
    return deleted;
  }

  const index = productStore.findIndex((item) => item.id === productId);
  if (index === -1) {
    return null;
  }

  const [removed] = productStore.splice(index, 1);
  return removed;
}

export async function seedProductsIfNeeded() {
  if (isDatabaseReady()) {
    await ensureDatabaseSeedProducts();
  }
}
