const test = require("node:test");
const assert = require("node:assert/strict");
const crypto = require("node:crypto");
const { verifyDjangoPassword } = require("../services/passwords");

test("verifies Django PBKDF2-SHA256 hashes and rejects incorrect passwords", () => {
  const password = "correct horse battery staple";
  const salt = "migration-test-salt";
  const rounds = 1200;
  const digest = crypto.pbkdf2Sync(password, salt, rounds, 32, "sha256").toString("base64");
  const encoded = `pbkdf2_sha256$${rounds}$${salt}$${digest}`;

  assert.equal(verifyDjangoPassword(password, encoded), true);
  assert.equal(verifyDjangoPassword("incorrect", encoded), false);
  assert.equal(verifyDjangoPassword(password, "unsupported$1$salt$hash"), false);
});
