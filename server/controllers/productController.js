const Product = require("../models/Product");
const { idQuery, serializeProduct } = require("../services/identifiers");

const editableFields = [
  "name",
  "image",
  "brand",
  "category",
  "description",
  "rating",
  "numReviews",
  "price",
  "countInStock",
];

async function listProducts(req, res) {
  const products = await Product.find().sort({ createdAt: 1, legacyId: 1 });
  return res.json(products.map(serializeProduct));
}

async function getProduct(req, res) {
  const query = idQuery(req.params.id);
  const product = query ? await Product.findOne(query) : null;
  if (!product) return res.status(404).json({ detail: "Product not found." });
  return res.json(serializeProduct(product));
}

async function createProduct(req, res) {
  const product = await Product.create({
    user: req.user._id,
    name: "Sample Name",
    price: 0,
    brand: "Sample Brand",
    countInStock: 0,
    category: "Sample Category",
    description: "",
  });
  return res.status(201).json(serializeProduct(product));
}

async function updateProduct(req, res) {
  const query = idQuery(req.params.id);
  const values = {};
  for (const key of editableFields) {
    if (Object.prototype.hasOwnProperty.call(req.body, key)) {
      values[key] = req.body[key];
    }
  }
  if (values.price !== undefined) values.price = Number(values.price);
  if (values.countInStock !== undefined) values.countInStock = Number(values.countInStock);
  if (values.rating !== undefined) values.rating = Number(values.rating);
  if (values.numReviews !== undefined) values.numReviews = Number(values.numReviews);
  if (Object.values(values).some((value) => typeof value === "number" && !Number.isFinite(value))) {
    return res.status(400).json({ detail: "Product numeric fields must contain valid numbers." });
  }

  const product = query
    ? await Product.findOneAndUpdate(query, { $set: values }, { new: true, runValidators: true })
    : null;
  if (!product) return res.status(404).json({ detail: "Product not found." });
  return res.json(serializeProduct(product));
}

async function deleteProduct(req, res) {
  const query = idQuery(req.params.id);
  const product = query ? await Product.findOneAndDelete(query) : null;
  if (!product) return res.status(404).json({ detail: "Product not found." });
  return res.json("Product Deleted....");
}

async function uploadProductImage(req, res) {
  if (!req.file) return res.status(400).json({ detail: "An image file is required." });
  const query = idQuery(req.body.product_id);
  const product = query ? await Product.findOne(query) : null;
  if (!product) return res.status(404).json({ detail: "Product not found." });
  product.image = `/images/${req.file.filename}`;
  await product.save();
  return res.json(product.image);
}

module.exports = {
  createProduct,
  deleteProduct,
  getProduct,
  listProducts,
  updateProduct,
  uploadProductImage,
};
