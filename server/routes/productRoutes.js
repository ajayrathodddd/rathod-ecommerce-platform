const express = require("express");
const products = require("../controllers/productController");
const { requireAdmin, requireAuth } = require("../middleware/auth");
const { asyncHandler } = require("../middleware/errors");
const { upload } = require("../middleware/upload");

const router = express.Router();
router.get("/products/", asyncHandler(products.listProducts));
router.post("/products/create/", requireAuth, requireAdmin, asyncHandler(products.createProduct));
router.put("/products/update/:id/", requireAuth, requireAdmin, asyncHandler(products.updateProduct));
router.delete("/products/delete/:id/", requireAuth, requireAdmin, asyncHandler(products.deleteProduct));
router.post(
  "/products/upload/",
  requireAuth,
  requireAdmin,
  upload.single("image"),
  asyncHandler(products.uploadProductImage)
);
router.get("/product/:id/", asyncHandler(products.getProduct));

module.exports = router;
