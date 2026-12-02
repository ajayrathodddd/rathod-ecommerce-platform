const jwt = require("jsonwebtoken");
const User = require("../models/User");
const { idQuery } = require("../services/identifiers");

async function requireAuth(req, res, next) {
  const authorization = req.get("authorization") || "";
  const [scheme, token] = authorization.split(" ");

  if (scheme !== "Bearer" || !token) {
    return res.status(401).json({ detail: "Not authorized, token missing." });
  }

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    const query = idQuery(payload.sub);
    const user = query ? await User.findOne(query) : null;
    if (!user || !user.isActive) {
      return res.status(401).json({ detail: "Not authorized, user unavailable." });
    }
    req.user = user;
    return next();
  } catch (error) {
    if (error.name === "JsonWebTokenError" || error.name === "TokenExpiredError") {
      return res.status(401).json({ detail: "Not authorized, token invalid." });
    }
    return next(error);
  }
}

function requireAdmin(req, res, next) {
  if (!req.user || !req.user.isAdmin) {
    return res.status(403).json({ detail: "Not authorized as an administrator." });
  }
  return next();
}

module.exports = { requireAdmin, requireAuth };
