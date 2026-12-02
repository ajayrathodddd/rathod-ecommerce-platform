require("dotenv").config();

const fs = require("node:fs");
const mongoose = require("mongoose");
const Product = require("../models/Product");

async function main() {
  const file = "./migration-export.json";

  if (!fs.existsSync(file)) {
    throw new Error("migration-export.json not found.");
  }

  const data = JSON.parse(fs.readFileSync(file, "utf8"));

  await mongoose.connect(process.env.MONGODB_URI);

  for (const row of data.products || []) {
    await Product.findOneAndUpdate(
      { legacyId: Number(row._id) },
      {
        $set: {
          legacyId: Number(row._id),
          name: row.name || "",
          image: row.image || "",
          brand: row.brand || "",
          category: row.category || "",
          description: row.description || "",
          rating: Number(row.rating) || 0,
          numReviews: Number(row.numReviews) || 0,
          price: Number(row.price) || 0,
          countInStock: Number(row.countInStock) || 0,
          createdAt: row.createdAt ? new Date(row.createdAt) : new Date(),
        },
      },
      { upsert: true, new: true }
    );
  }

  console.log(`Successfully imported ${data.products.length} products.`);
  await mongoose.disconnect();
}

main().catch(async (error) => {
  console.error(error);
  await mongoose.disconnect();
  process.exitCode = 1;
});
