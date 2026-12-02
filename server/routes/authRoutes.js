const express = require("express");
const { getRoutes, login, register } = require("../controllers/authController");
const { asyncHandler } = require("../middleware/errors");

const router = express.Router();
router.get("/", asyncHandler(getRoutes));
router.post("/users/register/", asyncHandler(register));
router.post("/users/signup/", asyncHandler(register));
router.post("/users/login/", asyncHandler(login));

module.exports = router;
