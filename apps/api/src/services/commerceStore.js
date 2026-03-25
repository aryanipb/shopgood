import bcrypt from "bcryptjs";
import mongoose from "mongoose";
import { Cart } from "../models/Cart.js";
import { Order } from "../models/Order.js";
import { User } from "../models/User.js";
import { featuredProducts } from "../seed/featuredProducts.js";
import { findProductById, listProducts } from "./productService.js";
import { HttpError } from "../utils/http.js";

const demoPasswordHash = bcrypt.hashSync("demo12345", 10);

const demoUsers = [
  {
    id: "user-demo-001",
    name: "Demo Customer",
    email: "demo@shopgood.app",
    passwordHash: demoPasswordHash,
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
  },
  {
    id: "admin-demo-001",
    name: "Demo Admin",
    email: "admin@shopgood.app",
    passwordHash: demoPasswordHash,
    role: "admin",
    wishlist: [],
    addresses: []
  }
];

const demoCarts = {
  "user-demo-001": [
    {
      productId: "sku-travel-backpack",
      quantity: 1
    }
  ]
};

const demoOrders = [
  {
    id: "order-demo-001",
    userId: "user-demo-001",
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
    status: "confirmed",
    createdAt: "2026-03-24T10:00:00.000Z"
  }
];

function isDatabaseReady() {
  return mongoose.connection.readyState === 1;
}

function serializeUser(user) {
  if (!user) {
    return null;
  }

  return {
    id: String(user.id || user._id),
    name: user.name,
    email: user.email,
    passwordHash: user.passwordHash,
    role: user.role,
    wishlist: user.wishlist || [],
    addresses: user.addresses || []
  };
}

async function mapCartItems(items) {
  const resolved = await Promise.all(
    items.map(async (item) => {
      const product = await findProductById(item.productId);
      return {
        ...item,
        name: product?.name || "Unknown product",
        price: product?.price || 0
      };
    })
  );

  return resolved;
}

async function mapWishlistProducts(productIds) {
  const products = await Promise.all(productIds.map((productId) => findProductById(productId)));
  return products.filter(Boolean);
}

async function getAdminProductCount() {
  const { total } = await listProducts({});
  return total;
}

function mapOrder(order) {
  return {
    id: String(order.id || order._id),
    userId: order.userId,
    items: order.items,
    shippingAddress: order.shippingAddress,
    total: order.total,
    status: order.status,
    createdAt: order.createdAt
  };
}

async function ensureDatabaseDemoUsers() {
  if (!isDatabaseReady()) {
    return;
  }

  let customer = await User.findOne({ email: "demo@shopgood.app" });
  if (!customer) {
    customer = await User.create({
      name: "Demo Customer",
      email: "demo@shopgood.app",
      passwordHash: demoPasswordHash,
      role: "customer",
      wishlist: ["sku-wireless-headset"],
      addresses: demoUsers[0].addresses
    });

    await Cart.create({
      userId: String(customer._id),
      items: [{ productId: "sku-travel-backpack", quantity: 1 }]
    });

    await Order.create({
      userId: String(customer._id),
      items: demoOrders[0].items,
      shippingAddress: demoOrders[0].shippingAddress,
      total: 159.99,
      status: "confirmed"
    });
  }

  const admin = await User.findOne({ email: "admin@shopgood.app" });
  if (!admin) {
    await User.create({
      name: "Demo Admin",
      email: "admin@shopgood.app",
      passwordHash: demoPasswordHash,
      role: "admin",
      wishlist: [],
      addresses: []
    });
  }
}

async function ensureUserCart(userId) {
  if (!isDatabaseReady()) {
    return null;
  }

  let cart = await Cart.findOne({ userId });
  if (!cart) {
    cart = await Cart.create({
      userId,
      items: []
    });
  }

  return cart;
}

export async function findUserByEmail(email) {
  if (isDatabaseReady()) {
    await ensureDatabaseDemoUsers();
    return serializeUser(await User.findOne({ email: email.toLowerCase() }).lean());
  }

  return serializeUser(demoUsers.find((user) => user.email === email.toLowerCase()));
}

export async function getUserById(userId) {
  if (isDatabaseReady()) {
    await ensureDatabaseDemoUsers();
    const user = await User.findById(userId).lean();
    if (user) {
      await ensureUserCart(String(user._id));
    }
    return serializeUser(user);
  }

  return serializeUser(demoUsers.find((user) => user.id === userId));
}

export async function createUser({ name, email, passwordHash }) {
  if (isDatabaseReady()) {
    const user = await User.create({
      name,
      email: email.toLowerCase(),
      passwordHash,
      role: "customer"
    });

    await Cart.create({
      userId: String(user._id),
      items: []
    });

    return serializeUser(user.toObject());
  }

  const newUser = {
    id: `user-demo-${String(demoUsers.length + 1).padStart(3, "0")}`,
    name,
    email: email.toLowerCase(),
    passwordHash,
    role: "customer",
    wishlist: [],
    addresses: []
  };

  demoUsers.push(newUser);
  demoCarts[newUser.id] = [];

  return serializeUser(newUser);
}

export async function saveUserAddress(userId, address) {
  const normalizedAddress = {
    fullName: address.fullName || "",
    line1: address.line1 || "",
    city: address.city || "",
    state: address.state || "",
    postalCode: address.postalCode || "",
    country: address.country || "India",
    isDefault: true
  };

  if (isDatabaseReady()) {
    const user = await User.findById(userId);
    if (!user) {
      return null;
    }

    user.addresses = [normalizedAddress];
    await user.save();
    return serializeUser(user.toObject());
  }

  const user = demoUsers.find((entry) => entry.id === userId);
  if (!user) {
    return null;
  }

  user.addresses = [normalizedAddress];
  return serializeUser(user);
}

export async function getCartByUserId(userId) {
  if (isDatabaseReady()) {
    await ensureUserCart(userId);
    const cart = await Cart.findOne({ userId }).lean();
    return mapCartItems(cart?.items || []);
  }

  return mapCartItems(demoCarts[userId] || []);
}

export async function addCartItem(userId, productId, quantity) {
  const product = await findProductById(productId);
  if (!product) {
    throw new HttpError(404, "Product not found");
  }

  if (isDatabaseReady()) {
    const cart = await ensureUserCart(userId);
    const items = cart?.items || [];
    const existing = items.find((item) => item.productId === productId);

    if (existing) {
      existing.quantity += quantity;
    } else {
      items.push({ productId, quantity });
    }

    cart.items = items;
    await cart.save();

    return getCartByUserId(userId);
  }

  const cart = demoCarts[userId] || [];
  const existing = cart.find((item) => item.productId === productId);

  if (existing) {
    existing.quantity += quantity;
  } else {
    cart.push({ productId, quantity });
  }

  demoCarts[userId] = cart;
  return getCartByUserId(userId);
}

export async function updateCartItemQuantity(userId, productId, quantity) {
  const safeQuantity = Math.max(0, Number(quantity) || 0);

  if (!(await findProductById(productId))) {
    throw new HttpError(404, "Product not found");
  }

  if (isDatabaseReady()) {
    const cart = await ensureUserCart(userId);

    cart.items = cart.items
      .map((item) =>
        item.productId === productId ? { productId: item.productId, quantity: safeQuantity } : item
      )
      .filter((item) => item.quantity > 0);
    await cart.save();
    return getCartByUserId(userId);
  }

  const cart = demoCarts[userId] || [];
  demoCarts[userId] = cart
    .map((item) => (item.productId === productId ? { ...item, quantity: safeQuantity } : item))
    .filter((item) => item.quantity > 0);

  return getCartByUserId(userId);
}

export async function removeCartItem(userId, productId) {
  if (isDatabaseReady()) {
    const cart = await ensureUserCart(userId);

    cart.items = cart.items.filter((item) => item.productId !== productId);
    await cart.save();
    return getCartByUserId(userId);
  }

  demoCarts[userId] = (demoCarts[userId] || []).filter((item) => item.productId !== productId);
  return getCartByUserId(userId);
}

export async function getWishlistByUserId(userId) {
  if (isDatabaseReady()) {
    await ensureDatabaseDemoUsers();
    const user = await User.findById(userId).lean();
    return mapWishlistProducts(user?.wishlist || []);
  }

  const user = demoUsers.find((entry) => entry.id === userId);
  if (!user) {
    return [];
  }

  return mapWishlistProducts(user.wishlist);
}

export async function toggleWishlistProduct(userId, productId) {
  if (!(await findProductById(productId))) {
    throw new HttpError(404, "Product not found");
  }

  if (isDatabaseReady()) {
    await ensureDatabaseDemoUsers();
    const user = await User.findById(userId);
    if (!user) {
      throw new HttpError(404, "User not found");
    }

    if (user.wishlist.includes(productId)) {
      user.wishlist = user.wishlist.filter((id) => id !== productId);
    } else {
      user.wishlist.push(productId);
    }

    await user.save();
    return getWishlistByUserId(userId);
  }

  const user = demoUsers.find((entry) => entry.id === userId);
  if (!user) {
    throw new HttpError(404, "User not found");
  }

  if (user.wishlist.includes(productId)) {
    user.wishlist = user.wishlist.filter((id) => id !== productId);
  } else {
    user.wishlist.push(productId);
  }

  return getWishlistByUserId(userId);
}

export async function getOrdersByUserId(userId) {
  if (isDatabaseReady()) {
    await ensureDatabaseDemoUsers();
    return (await Order.find({ userId }).sort({ createdAt: -1 }).lean()).map(mapOrder);
  }

  return demoOrders.filter((order) => order.userId === userId).map(mapOrder);
}

export async function getOrderById(orderId, requester) {
  if (isDatabaseReady()) {
    const order = await Order.findById(orderId).lean();
    if (!order) {
      return null;
    }

    const mapped = mapOrder(order);
    if (requester.role !== "admin" && mapped.userId !== requester.sub) {
      return null;
    }

    return mapped;
  }

  const order = demoOrders.find((entry) => entry.id === orderId);
  if (!order) {
    return null;
  }

  if (requester.role !== "admin" && order.userId !== requester.sub) {
    return null;
  }

  return mapOrder(order);
}

export async function createOrderFromCart(userId, shippingAddress) {
  const items = await getCartByUserId(userId);
  if (!items.length) {
    throw new HttpError(400, "Cannot checkout with an empty cart");
  }

  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (isDatabaseReady()) {
    const order = await Order.create({
      userId,
      items: items.map((item) => ({
        productId: item.productId,
        name: item.name,
        quantity: item.quantity,
        price: item.price
      })),
      shippingAddress,
      total,
      status: "pending"
    });

    await Cart.findOneAndUpdate({ userId }, { items: [] }, { upsert: true });

    return mapOrder(order);
  }

  const order = {
    id: `order-demo-${String(demoOrders.length + 1).padStart(3, "0")}`,
    userId,
    items,
    shippingAddress,
    total,
    status: "pending",
    createdAt: new Date().toISOString()
  };

  demoOrders.unshift(order);
  demoCarts[userId] = [];

  return mapOrder(order);
}

export async function getAdminSummary() {
  if (isDatabaseReady()) {
    await ensureDatabaseDemoUsers();
    const [users, orders, carts] = await Promise.all([
      User.countDocuments(),
      Order.countDocuments(),
      Cart.countDocuments()
    ]);

    return {
      users,
      orders,
      carts,
      products: await getAdminProductCount()
    };
  }

  return {
    users: demoUsers.length,
    orders: demoOrders.length,
    carts: Object.keys(demoCarts).length,
    products: await getAdminProductCount()
  };
}

export async function getAdminUsers() {
  if (isDatabaseReady()) {
    await ensureDatabaseDemoUsers();
    const users = await User.find().sort({ createdAt: -1 }).lean();
    return users.map((user) => ({
      id: String(user._id),
      name: user.name,
      email: user.email,
      role: user.role
    }));
  }

  return demoUsers.map((user) => ({
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role
  }));
}

export async function getAdminOrders() {
  if (isDatabaseReady()) {
    await ensureDatabaseDemoUsers();
    return (await Order.find().sort({ createdAt: -1 }).lean()).map(mapOrder);
  }

  return demoOrders.map(mapOrder);
}

export async function updateOrderStatus(orderId, status) {
  const allowedStatuses = ["pending", "confirmed", "packed", "shipped", "delivered"];

  if (!allowedStatuses.includes(status)) {
    return null;
  }

  if (isDatabaseReady()) {
    const order = await Order.findById(orderId);
    if (!order) {
      return null;
    }

    order.status = status;
    await order.save();
    return mapOrder(order);
  }

  const order = demoOrders.find((entry) => entry.id === orderId);
  if (!order) {
    return null;
  }

  order.status = status;
  return mapOrder(order);
}
