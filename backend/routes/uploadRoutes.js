// backend/routes/uploadRoutes.js
const express = require("express");
const multer = require("multer");
const authMiddleware = require("../middleware/authMiddleware");
const cloudinary = require("../config/cloudinary");

const router = express.Router();

// File memory storage (RAM-la vechukkum, disk-la save pannama)
const storage = multer.memoryStorage();
const upload = multer({ storage });

// POST /api/upload/image  (single image upload)
router.post(
  "/image",
  authMiddleware,
  upload.single("image"),
  async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ message: "No file uploaded" });
      }

      // Buffer -> base64 data URI
      const base64 = `data:${req.file.mimetype};base64,${req.file.buffer.toString(
        "base64"
      )}`;

      const result = await cloudinary.uploader.upload(base64, {
        folder: "aksith",
      });

      res.json({ url: result.secure_url });
    } catch (err) {
      console.error("Upload error:", err.message);
      res.status(500).json({ message: "Image upload failed" });
    }
  }
);

module.exports = router;