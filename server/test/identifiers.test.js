const test = require("node:test");
const assert = require("node:assert/strict");
const mongoose = require("mongoose");
const { idQuery, imagePath, publicId } = require("../services/identifiers");

test("keeps legacy numeric identifiers available to existing API clients", () => {
  const user = { _id: new mongoose.Types.ObjectId(), legacyId: 17 };
  assert.equal(publicId(user), 17);
  assert.deepEqual(idQuery("17"), {
    $or: [{ legacyId: 17 }],
  });
});

test("only treats 24-character hexadecimal strings as Mongo identifiers", () => {
  const id = new mongoose.Types.ObjectId().toHexString();
  assert.deepEqual(idQuery(id), { $or: [{ _id: id }] });
  assert.equal(idQuery("not-an-id"), null);
});

test("uses Mongo identifiers for new documents and normalizes Django media URLs", () => {
  const mongoId = new mongoose.Types.ObjectId();
  assert.equal(publicId({ _id: mongoId, legacyId: null }), String(mongoId));
  assert.equal(imagePath("images/catalog/item.jpg"), "/images/catalog/item.jpg");
  assert.equal(imagePath("/image/item.jpg"), "/image/item.jpg");
});
