const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    legacyId: { type: Number, default: null },
    username: { type: String, required: true, unique: true, trim: true, lowercase: true },
    email: {
      type: String,
      default: "",
      trim: true,
      lowercase: true,
    },
    firstName: { type: String, default: "" },
    lastName: { type: String, default: "" },
    passwordHash: { type: String, required: true },
    isAdmin: { type: Boolean, default: false },
    isActive: { type: Boolean, default: true },
    dateJoined: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

userSchema.index({ legacyId: 1 }, { sparse: true });

module.exports = mongoose.model("User", userSchema);
