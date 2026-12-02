const express = require("express");
const orders = require("../controllers/orderController");
const { requireAdmin, requireAuth } = require("../middleware/auth");
const { asyncHandler } = require("../middleware/errors");

const router = express.Router();
router.post("/orders/add/", requireAuth, asyncHandler(orders.createOrder));
router.get("/orders/", requireAuth, requireAdmin, asyncHandler(orders.getAllOrders));
router.get("/orders/myorders/", requireAuth, asyncHandler(orders.getMyOrders));
router.put("/orders/:id/deliver/", requireAuth, requireAdmin, asyncHandler(orders.deliverOrder));
router.get("/orders/:id/", requireAuth, asyncHandler(orders.getOrder));

module.exports = router;
