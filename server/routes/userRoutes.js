const express = require("express");
const users = require("../controllers/userController");
const { requireAdmin, requireAuth } = require("../middleware/auth");
const { asyncHandler } = require("../middleware/errors");

const router = express.Router();
router.get("/users/profile/", requireAuth, asyncHandler(users.getProfile));
router.put("/users/profile/update/", requireAuth, asyncHandler(users.updateProfile));
router.get("/users/getallusers/", requireAuth, requireAdmin, asyncHandler(users.listUsers));
router.put("/users/update/:id/", requireAuth, requireAdmin, asyncHandler(users.updateUser));
router.delete("/users/delete/:id/", requireAuth, requireAdmin, asyncHandler(users.deleteUser));
router.get("/users/:id/", requireAuth, asyncHandler(users.getUser));

module.exports = router;
