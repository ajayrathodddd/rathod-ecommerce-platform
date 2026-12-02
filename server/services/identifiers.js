const mongoose = require("mongoose");

function publicId(document) {
  if (!document) return null;
  return document.legacyId !== null && document.legacyId !== undefined
    ? document.legacyId
    : String(document._id);
}

function idQuery(value) {
  const query = [];
  if (/^\d+$/.test(String(value))) {
    query.push({ legacyId: Number(value) });
  }
  if (typeof value === "string" && mongoose.isObjectIdOrHexString(value)) {
    query.push({ _id: value });
  }
  return query.length ? { $or: query } : null;
}

function imagePath(value) {
  if (!value || /^https?:\/\//i.test(value) || value.startsWith("/")) {
    return value || "";
  }
  if (value.startsWith("images/")) {
    return `/${value}`;
  }
  return value;
}

function serializeUser(user, includeToken) {
  const result = {
    id: publicId(user),
    _id: publicId(user),
    username: user.username || user.email,
    email: user.email,
    first_name: user.firstName,
    last_name: user.lastName,
    isAdmin: user.isAdmin,
  };
  if (includeToken) result.token = includeToken;
  return result;
}

function serializeProduct(product) {
  return {
    _id: publicId(product),
    user: product.user
      ? product.user._id
        ? publicId(product.user)
        : String(product.user)
      : null,
    name: product.name,
    image: imagePath(product.image),
    brand: product.brand,
    category: product.category,
    description: product.description,
    rating: product.rating,
    numReviews: product.numReviews,
    price: product.price,
    countInStock: product.countInStock,
    createdAt: product.createdAt,
  };
}

function serializeOrder(order) {
  const user = order.user && order.user.email
    ? serializeUser(order.user)
    : order.user;

  return {
    id: publicId(order),
    _id: publicId(order),
    user: user || null,
    paymentMethod: order.paymentMethod,
    taxPrice: order.taxPrice,
    shippingPrice: order.shippingPrice,
    totalPrice: order.totalPrice,
    isPaid: order.isPaid,
    paidAt: order.paidAt,
    isDelivered: order.isDelivered,
    deliveredAt: order.deliveredAt,
    createdAt: order.createdAt,
    orderItems: (order.orderItems || []).map((item) => ({
      id: item.legacyId || String(item._id),
      _id: item.legacyId || String(item._id),
      product: item.product && item.product.legacyId !== undefined
        ? publicId(item.product)
        : item.product
          ? String(item.product._id || item.product)
          : null,
      order: publicId(order),
      name: item.name,
      qty: item.qty,
      price: item.price,
      image: imagePath(item.image),
    })),
    shippingAddress: order.shippingAddress
      ? {
          id: order.shippingAddress.legacyId || String(order.shippingAddress._id),
          _id: order.shippingAddress.legacyId || String(order.shippingAddress._id),
          order: publicId(order),
          address: order.shippingAddress.address,
          city: order.shippingAddress.city,
          postalCode: order.shippingAddress.postalCode,
          country: order.shippingAddress.country,
          shippingPrice: order.shippingAddress.shippingPrice,
        }
      : false,
  };
}

module.exports = {
  idQuery,
  imagePath,
  publicId,
  serializeOrder,
  serializeProduct,
  serializeUser,
};
