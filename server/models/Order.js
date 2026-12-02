const mongoose = require("mongoose");

const orderItemSchema = new mongoose.Schema(
  {
    legacyId: { type: Number, default: null },
    product: { type: mongoose.Schema.Types.ObjectId, ref: "Product", default: null },
    name: { type: String, default: "" },
    qty: { type: Number, min: 1, default: 1 },
    price: { type: String, default: "0" },
    image: { type: String, default: "" },
  },
  { _id: true }
);

const shippingAddressSchema = new mongoose.Schema(
  {
    legacyId: { type: Number, default: null },
    address: { type: String, default: "" },
    city: { type: String, default: "" },
    postalCode: { type: String, default: "" },
    country: { type: String, default: "" },
    shippingPrice: { type: String, default: "" },
  },
  { _id: true }
);

const orderSchema = new mongoose.Schema(
  {
    legacyId: { type: Number, default: null },
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null },
    paymentMethod: { type: String, default: "Cash on Delivery" },
    taxPrice: { type: String, default: "0" },
    shippingPrice: { type: String, default: "0" },
    totalPrice: { type: String, default: "0" },
    isPaid: { type: Boolean, default: false },
    paidAt: { type: Date, default: null },
    isDelivered: { type: Boolean, default: false },
    deliveredAt: { type: Date, default: null },
    createdAt: { type: Date, default: Date.now },
    orderItems: { type: [orderItemSchema], default: [] },
    shippingAddress: { type: shippingAddressSchema, default: null },
  },
  { timestamps: true }
);

orderSchema.index({ legacyId: 1 }, { sparse: true });

module.exports = mongoose.model("Order", orderSchema);
