const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    legacyId: { type: Number, default: null },
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null },
    name: { type: String, default: "" },
    image: { type: String, default: "" },
    brand: { type: String, default: "" },
    category: { type: String, default: "" },
    description: { type: String, default: "" },
    rating: { type: Number, default: 0 },
    numReviews: { type: Number, default: 0 },
    price: { type: Number, default: 0, min: 0 },
    countInStock: { type: Number, default: 0, min: 0 },
    createdAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

productSchema.index({ legacyId: 1 }, { sparse: true });

module.exports = mongoose.model("Product", productSchema);
