const jwt = require("jsonwebtoken");

function issueToken(user) {
  if (!process.env.JWT_SECRET) {
    throw new Error("JWT_SECRET must be set before issuing authentication tokens.");
  }
  return jwt.sign({}, process.env.JWT_SECRET, {
    subject: String(user._id),
    expiresIn: process.env.JWT_EXPIRES_IN || "5d",
  });
}

module.exports = { issueToken };
