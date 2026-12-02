const crypto = require("node:crypto");
const bcrypt = require("bcryptjs");

async function hashPassword(password) {
  return bcrypt.hash(password, 12);
}

function verifyDjangoPassword(password, encoded) {
  const [algorithm, roundsText, salt, hashText] = String(encoded).split("$");
  if (!["pbkdf2_sha256", "pbkdf2_sha1"].includes(algorithm)) return false;

  const rounds = Number(roundsText);
  if (!Number.isInteger(rounds) || rounds < 1 || rounds > 2000000 || !salt || !hashText) {
    return false;
  }

  const digest = algorithm === "pbkdf2_sha256" ? "sha256" : "sha1";
  const expected = Buffer.from(hashText, "base64");
  const actual = crypto.pbkdf2Sync(password, salt, rounds, expected.length, digest);
  return actual.length === expected.length && crypto.timingSafeEqual(actual, expected);
}

async function verifyPassword(password, encoded) {
  if (String(encoded).startsWith("$2")) {
    return bcrypt.compare(password, encoded);
  }
  return verifyDjangoPassword(password, encoded);
}

module.exports = { hashPassword, verifyDjangoPassword, verifyPassword };
