require("dotenv").config({
  path: require("path").resolve(__dirname, "../.env"),
});

const fs = require("node:fs");
const mongoose = require("mongoose");
const User = require("../models/User");
const Product = require("../models/Product");
const Review = require("../models/Review");
const Order = require("../models/Order");

function asDate(value) {
  if (!value) return null;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
}

async function upsertByLegacyId(Model, legacyId, values) {
  return Model.findOneAndUpdate(
    { legacyId: Number(legacyId) },
    { $set: { ...values, legacyId: Number(legacyId) } },
    { upsert: true, new: true, runValidators: true, setDefaultsOnInsert: true }
  );
}

async function importExport(filePath) {
  if (!filePath || !fs.existsSync(filePath)) {
    throw new Error("Pass the path to the JSON file created by export_sqlite.py.");
  }
  const data = JSON.parse(fs.readFileSync(filePath, "utf8"));
  const users = new Map();
  const products = new Map();

  for (const row of data.users || []) {
    const user = await upsertByLegacyId(User, row.id, {
      username: row.username || row.email,
      email: row.email || row.username,
      firstName: row.first_name || "",
      lastName: row.last_name || "",
      passwordHash: row.password,
      isAdmin: Boolean(row.is_staff || row.is_superuser),
      isActive: Boolean(row.is_active),
      dateJoined: asDate(row.date_joined) || new Date(),
    });
    users.set(Number(row.id), user);
  }

  for (const row of data.products || []) {
    const product = await upsertByLegacyId(Product, row._id, {
      user: users.get(Number(row.user_id))?._id || null,
      name: row.name || "",
      image: row.image || "",
      brand: row.brand || "",
      category: row.category || "",
      description: row.description || "",
      rating: row.rating === null ? 0 : Number(row.rating),
      numReviews: row.numReviews || 0,
      price: row.price === null ? 0 : Number(row.price),
      countInStock: row.countInStock || 0,
      createdAt: asDate(row.createdAt) || new Date(),
    });
    products.set(Number(row._id), product);
  }

  for (const row of data.reviews || []) {
    await upsertByLegacyId(Review, row._id, {
      product: products.get(Number(row.product_id))?._id || null,
      user: users.get(Number(row.user_id))?._id || null,
      name: row.name || "",
      rating: row.rating || 0,
      comment: row.comment || "",
      createdAt: asDate(row.createdAt) || new Date(),
    });
  }

  const itemsByOrder = new Map();
  for (const row of data.orderItems || []) {
    const key = Number(row.order_id);
    if (!itemsByOrder.has(key)) itemsByOrder.set(key, []);
    itemsByOrder.get(key).push({
      legacyId: Number(row._id),
      product: products.get(Number(row.product_id))?._id || null,
      name: row.name || "",
      qty: row.qty || 0,
      price: row.price || "0",
      image: row.image || "",
    });
  }

  const addressesByOrder = new Map();
  for (const row of data.shippingAddresses || []) {
    addressesByOrder.set(Number(row.order_id), {
      legacyId: Number(row._id),
      address: row.address || "",
      city: row.city || "",
      postalCode: row.postalCode || "",
      country: row.country || "",
      shippingPrice: row.shippingPrice || "",
    });
  }

  for (const row of data.orders || []) {
    await upsertByLegacyId(Order, row._id, {
      user: users.get(Number(row.user_id))?._id || null,
      paymentMethod: row.paymentMethod || "Cash on Delivery",
      taxPrice: row.taxPrice || "0",
      shippingPrice: row.shippingPrice || "0",
      totalPrice: row.totalPrice || "0",
      isPaid: Boolean(row.isPaid),
      paidAt: asDate(row.paidAt),
      isDelivered: Boolean(row.isDelivered),
      deliveredAt: asDate(row.deliveredAt),
      createdAt: asDate(row.createdAt) || new Date(),
      orderItems: itemsByOrder.get(Number(row._id)) || [],
      shippingAddress: addressesByOrder.get(Number(row._id)) || null,
    });
  }

  console.log(
    `Imported users=${users.size}, products=${products.size}, reviews=${(data.reviews || []).length}, orders=${(data.orders || []).length}.`
  );
}

async function main() {
  await mongoose.connect(process.env.MONGODB_URI);
  await importExport(process.argv[2]);
  await mongoose.disconnect();
}

main().catch(async (error) => {
  console.error("SQLite import failed:", error.message);
  await mongoose.disconnect();
  process.exitCode = 1;
});
