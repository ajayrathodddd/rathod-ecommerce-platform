const User = require("../models/User");
const { idQuery, serializeUser } = require("../services/identifiers");
const { hashPassword } = require("../services/passwords");
const { issueToken } = require("./token");

async function listUsers(req, res) {
  const users = await User.find().sort({ dateJoined: 1, legacyId: 1 });
  return res.json(users.map((user) => serializeUser(user)));
}

async function getUser(req, res) {
  const query = idQuery(req.params.id);
  const user = query ? await User.findOne(query) : null;
  if (!user) return res.status(404).json({ detail: "User not found." });
  if (String(user._id) !== String(req.user._id) && !req.user.isAdmin) {
    return res.status(403).json({ detail: "Not authorized to view this user." });
  }
  return res.json(serializeUser(user));
}

async function getProfile(req, res) {
  return res.json(serializeUser(req.user));
}

async function updateProfile(req, res) {
  const { fname, lname, password } = req.body;
  if (!String(fname || "").trim() || !String(lname || "").trim()) {
    return res.status(400).json({ detail: "First name and last name are required." });
  }
  req.user.firstName = String(fname).trim();
  req.user.lastName = String(lname).trim();
  if (password) {
    if (typeof password !== "string" || password.length < 8) {
      return res.status(400).json({ detail: "Password must be at least 8 characters long." });
    }
    req.user.passwordHash = await hashPassword(password);
  }
  await req.user.save();
  return res.json(serializeUser(req.user, issueToken(req.user)));
}

async function updateUser(req, res) {
  const query = idQuery(req.params.id);
  const user = query ? await User.findOne(query) : null;
  if (!user) return res.status(404).json({ detail: "User not found." });
  if (req.body.name !== undefined || req.body.fname !== undefined) {
    user.firstName = String(req.body.name || req.body.fname).trim();
  }
  if (req.body.email !== undefined) {
    user.email = String(req.body.email).trim().toLowerCase();
    user.username = user.email;
  }
  if (req.body.isAdmin !== undefined) user.isAdmin = Boolean(req.body.isAdmin);
  await user.save();
  return res.json(serializeUser(user));
}

async function deleteUser(req, res) {
  const query = idQuery(req.params.id);
  const user = query ? await User.findOneAndDelete(query) : null;
  if (!user) return res.status(404).json({ detail: "User not found." });
  return res.json("User is Deleted...");
}

module.exports = { deleteUser, getProfile, getUser, listUsers, updateProfile, updateUser };
