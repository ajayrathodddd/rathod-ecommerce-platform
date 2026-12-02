const Order = require("../models/Order");
const Product = require("../models/Product");
const { idQuery, serializeOrder } = require("../services/identifiers");

async function populateOrder(order) {
  await order.populate("user");
  await order.populate("orderItems.product");
  return serializeOrder(order);
}

async function createOrder(req, res) {
  const { orderItems, shippingAddress } = req.body;
  if (!Array.isArray(orderItems) || orderItems.length === 0) {
    return res.status(400).json({ detail: "No Order Items." });
  }
  if (!shippingAddress || !["address", "city", "postalCode", "country"].every(
    (field) => String(shippingAddress[field] || "").trim()
  )) {
    return res.status(400).json({ detail: "A complete shipping address is required." });
  }

  const quantities = new Map();
  for (const item of orderItems) {
    const productId = item.product || item._id;
    const qty = Number(item.qty);
    if (!productId || !Number.isInteger(qty) || qty < 1) {
      return res.status(400).json({ detail: "Each order item requires a product and a positive whole-number quantity." });
    }
    quantities.set(String(productId), (quantities.get(String(productId)) || 0) + qty);
  }

  const reserved = [];
  try {
    const items = [];
    let itemsTotal = 0;
    for (const [productId, qty] of quantities) {
      const query = idQuery(productId);
      const product = query ? await Product.findOne(query) : null;
      if (!product) {
        const error = new Error(`Product ${productId} was not found.`);
        error.status = 400;
        throw error;
      }

      const result = await Product.updateOne(
        { _id: product._id, countInStock: { $gte: qty } },
        { $inc: { countInStock: -qty } }
      );
      if (result.modifiedCount !== 1) {
        const error = new Error(`${product.name} does not have enough stock.`);
        error.status = 400;
        throw error;
      }
      reserved.push({ product, qty });

      const price = Number(product.price);
      itemsTotal += price * qty;
      items.push({
        product: product._id,
        name: product.name,
        qty,
        price: price.toFixed(2),
        image: product.image,
      });
    }

    const shippingPrice = itemsTotal > 10000 ? 0 : 100;
    const taxPrice = itemsTotal * 0.1;
    const order = await Order.create({
      user: req.user._id,
      paymentMethod: "Cash on Delivery",
      taxPrice: taxPrice.toFixed(2),
      shippingPrice: shippingPrice.toFixed(2),
      totalPrice: (itemsTotal + shippingPrice + taxPrice).toFixed(2),
      orderItems: items,
      shippingAddress: {
        address: String(shippingAddress.address).trim(),
        city: String(shippingAddress.city).trim(),
        postalCode: String(shippingAddress.postalCode).trim(),
        country: String(shippingAddress.country).trim(),
        shippingPrice: shippingPrice.toFixed(2),
      },
    });

    return res.status(201).json(await populateOrder(order));
  } catch (error) {
    await Promise.all(reserved.map(({ product, qty }) =>
      Product.updateOne({ _id: product._id }, { $inc: { countInStock: qty } })
    ));
    throw error;
  }
}

async function getMyOrders(req, res) {
  const orders = await Order.find({ user: req.user._id })
    .sort({ createdAt: 1, legacyId: 1 })
    .populate("user")
    .populate("orderItems.product");
  return res.json(orders.map(serializeOrder));
}

async function getAllOrders(req, res) {
  const orders = await Order.find()
    .sort({ createdAt: 1, legacyId: 1 })
    .populate("user")
    .populate("orderItems.product");
  return res.json(orders.map(serializeOrder));
}

async function getOrder(req, res) {
  const query = idQuery(req.params.id);
  const order = query
    ? await Order.findOne(query).populate("user").populate("orderItems.product")
    : null;
  if (!order) return res.status(404).json({ detail: "Order does not exist." });
  if (!order.user || String(order.user._id) !== String(req.user._id)) {
    if (!req.user.isAdmin) {
      return res.status(403).json({ detail: "Not authorized to view this order." });
    }
  }
  return res.json(serializeOrder(order));
}

async function deliverOrder(req, res) {
  const query = idQuery(req.params.id);
  const order = query
    ? await Order.findOneAndUpdate(
        query,
        { isDelivered: true, deliveredAt: new Date() },
        { new: true }
      ).populate("user").populate("orderItems.product")
    : null;
  if (!order) return res.status(404).json({ detail: "Order does not exist." });
  return res.json(serializeOrder(order));
}

module.exports = { createOrder, deliverOrder, getAllOrders, getMyOrders, getOrder };
