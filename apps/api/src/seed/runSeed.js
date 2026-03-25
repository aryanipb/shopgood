import bcrypt from "bcryptjs";
import mongoose from "mongoose";
import { env } from "../config/env.js";
import { Cart } from "../models/Cart.js";
import { Order } from "../models/Order.js";
import { Product } from "../models/Product.js";
import { User } from "../models/User.js";
import { featuredProducts } from "./featuredProducts.js";

async function runSeed() {
  await mongoose.connect(env.mongoUri, {
    serverSelectionTimeoutMS: 5000
  });

  await Promise.all([
    Product.deleteMany({}),
    User.deleteMany({}),
    Cart.deleteMany({}),
    Order.deleteMany({})
  ]);

  await Product.insertMany(featuredProducts);

  const passwordHash = await bcrypt.hash("demo12345", 10);

  const customer = await User.create({
    name: "Demo Customer",
    email: "demo@shopgood.app",
    passwordHash,
    role: "customer",
    wishlist: ["sku-wireless-headset"],
    addresses: [
      {
        fullName: "Demo Customer",
        line1: "221 Market Road",
        city: "Bengaluru",
        state: "Karnataka",
        postalCode: "560001",
        country: "India",
        isDefault: true
      }
    ]
  });

  await User.create({
    name: "Demo Admin",
    email: "admin@shopgood.app",
    passwordHash,
    role: "admin",
    wishlist: [],
    addresses: []
  });

  await Cart.create({
    userId: String(customer._id),
    items: [{ productId: "sku-travel-backpack", quantity: 1 }]
  });

  await Order.create({
    userId: String(customer._id),
    items: [
      {
        productId: "sku-coffee-maker",
        name: "BrewCraft Precision Coffee Maker",
        quantity: 1,
        price: 159.99
      }
    ],
    shippingAddress: {
      fullName: "Demo Customer",
      line1: "221 Market Road",
      city: "Bengaluru",
      state: "Karnataka",
      postalCode: "560001",
      country: "India"
    },
    total: 159.99,
    status: "confirmed"
  });

  console.log("ShopGood seed completed");
  await mongoose.disconnect();
}

runSeed().catch(async (error) => {
  console.error("ShopGood seed failed", error);
  await mongoose.disconnect().catch(() => {});
  process.exit(1);
});
