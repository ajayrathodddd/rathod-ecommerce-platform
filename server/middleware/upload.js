const crypto = require("node:crypto");
const path = require("node:path");
const multer = require("multer");

const uploadsDirectory = path.resolve(__dirname, "..", "uploads");

const storage = multer.diskStorage({
  destination: uploadsDirectory,
  filename: (req, file, callback) => {
    const extension = path.extname(file.originalname).toLowerCase();
    callback(null, `${crypto.randomUUID()}${extension}`);
  },
});

const upload = multer({
  storage,
  limits: {
    fileSize: (Number(process.env.MAX_UPLOAD_SIZE_MB) || 5) * 1024 * 1024,
  },
  fileFilter: (req, file, callback) => {
    if (!["image/jpeg", "image/png", "image/webp", "image/gif"].includes(file.mimetype)) {
      const error = new Error("Only JPEG, PNG, WebP, or GIF images are allowed.");
      error.status = 400;
      return callback(error);
    }
    return callback(null, true);
  },
});

module.exports = { upload, uploadsDirectory };
