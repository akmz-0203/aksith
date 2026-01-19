// backend/routes/adminRoutes.js
const express = require("express");
const Listing = require("../models/Listing");
const authMiddleware = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");

const router = express.Router();

// GET /api/admin/listings  (all ads with user info)
router.get(
  "/listings",
  authMiddleware,
  adminMiddleware,
  async (req, res) => {
    try {
      const listings = await Listing.find()
        .populate("user", "name email phone role")
        .sort({ createdAt: -1 });

      res.json(listings);
    } catch (err) {
      console.error("Admin get listings error:", err.message);
      res.status(500).json({ message: "Server error" });
    }
  }
);

// DELETE /api/admin/listings/:id  (admin can delete any ad)
router.delete(
  "/listings/:id",
  authMiddleware,
  adminMiddleware,
  async (req, res) => {
    try {
      const listing = await Listing.findById(req.params.id);

      if (!listing) {
        return res.status(404).json({ message: "Listing not found" });
      }

      await listing.deleteOne();
      res.json({ message: "Listing deleted by admin" });
    } catch (err) {
      console.error("Admin delete listing error:", err.message);
      res.status(500).json({ message: "Server error" });
    }
  }
);

module.exports = router;