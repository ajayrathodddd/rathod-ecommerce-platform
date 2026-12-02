const mongoose = require("mongoose");

const reviewSchema = new mongoose.Schema(
  {
    legacyId: { type: Number, default: null },
    product: { type: mongoose.Schema.Types.ObjectId, ref: "Product", default: null },
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null },
    name: { type: String, default: "" },
    rating: { type: Number, default: 0 },
    comment: { type: String, default: "" },
    createdAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

reviewSchema.index({ legacyId: 1 }, { sparse: true });

module.exports = mongoose.model("Review", reviewSchema);
