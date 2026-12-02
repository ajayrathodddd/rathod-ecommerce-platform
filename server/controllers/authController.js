const User = require("../models/User");
const { idQuery, serializeUser } = require("../services/identifiers");
const { hashPassword, verifyPassword } = require("../services/passwords");
const { issueToken } = require("./token");

async function register(req, res) {
  const { fname, lname, email, password } = req.body || {};
  if (
    typeof fname !== "string" ||
    typeof lname !== "string" ||
    typeof email !== "string" ||
    typeof password !== "string" ||
    !fname.trim() ||
    !lname.trim() ||
    !email.trim() ||
    !password
  ) {
    return res.status(400).json({ detail: "First name, last name, email, and password are required." });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) || email.length > 254) {
    return res.status(400).json({ detail: "A valid email address is required." });
  }
  if (password.length < 8) {
    return res.status(400).json({ detail: "Password must be at least 8 characters long." });
  }

  const normalizedEmail = String(email).trim().toLowerCase();
  const exists = await User.exists({
    $or: [{ email: normalizedEmail }, { username: normalizedEmail }],
  });
  if (exists) return res.status(400).json({ detail: "User with this email already exists." });

  const user = await User.create({
    username: normalizedEmail,
    email: normalizedEmail,
    firstName: String(fname).trim(),
    lastName: String(lname).trim(),
    passwordHash: await hashPassword(password),
  });
  return res.status(201).json(serializeUser(user, issueToken(user)));
}

async function login(req, res) {
  const { username, email, password } = req.body || {};
  if (typeof password !== "string" || (!username && !email)) {
    return res.status(400).json({ detail: "Email and password are required." });
  }
  const identity = String(username || email || "").trim().toLowerCase();
  const user = await User.findOne({ $or: [{ email: identity }, { username: identity }] });
  if (!user || !user.isActive || !await verifyPassword(password || "", user.passwordHash)) {
    return res.status(401).json({ detail: "Invalid email or password." });
  }

  if (!String(user.passwordHash).startsWith("$2")) {
    user.passwordHash = await hashPassword(password);
    await user.save();
  }
  const token = issueToken(user);
  return res.json({ ...serializeUser(user, token), access: token });
}

async function getRoutes(req, res) {
  const base = `${req.protocol}://${req.get("host")}/api/`;
  return res.json([{
    products: `${base}products/`,
    product: `${base}product/1/`,
    login: `${base}users/login/`,
    signup: `${base}users/register/`,
  }]);
}

module.exports = { getRoutes, login, register };
