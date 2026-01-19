// backend/routes/listingRoutes.js
const express = require("express");
const Listing = require("../models/Listing");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

// ✅ GET /api/listings/category-counts  (category wise counts + total)
router.get("/category-counts", async (req, res) => {
  try {
    const { includeSold } = req.query;
    const matchStage = includeSold === "true" ? {} : { status: "active" };

    const result = await Listing.aggregate([
      { $match: matchStage },
      {
        $facet: {
          byCategory: [{ $group: { _id: "$category", count: { $sum: 1 } } }],
          total: [{ $count: "count" }],
        },
      },
    ]);

    const byCategoryArr = result?.[0]?.byCategory || [];
    const total = result?.[0]?.total?.[0]?.count || 0;

    const byCategory = byCategoryArr.reduce((acc, cur) => {
      acc[cur._id] = cur.count;
      return acc;
    }, {});

    res.json({ total, byCategory });
  } catch (err) {
    console.error("Category counts error:", err.message);
    res.status(500).json({ message: "Server error" });
  }
});

// POST /api/listings  (create new ad) - protected
router.post("/", authMiddleware, async (req, res) => {
  try {
    const { title, description, price, category, images } = req.body;

    if (!title || !description || !price || !category) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const listing = await Listing.create({
      title,
      description,
      price,
      category,
      images: images || [],
      user: req.user._id,
    });

    res.status(201).json(listing);
  } catch (err) {
    console.error("Create listing error:", err.message);
    res.status(500).json({ message: "Server error" });
  }
});

// GET /api/listings  (all ads, with optional filters)
router.get("/", async (req, res) => {
  try {
    const { category, minPrice, maxPrice, q, featured } = req.query;

    const filter = {};

    // category filter
    if (category && category !== "all") {
      filter.category = category;
    }

    // price range filter
    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = Number(minPrice);
      if (maxPrice) filter.price.$lte = Number(maxPrice);
    }

    // featured=true filter
    if (featured === "true") {
      filter.featured = true;
    }

    // keyword search in title OR description
    if (q) {
      filter.$or = [
        { title: { $regex: q, $options: "i" } },
        { description: { $regex: q, $options: "i" } },
      ];
    }

    const listings = await Listing.find(filter)
      .populate("user", "name phone")
      .sort({ createdAt: -1 });

    res.json(listings);
  } catch (err) {
    console.error("Get listings error:", err.message);
    res.status(500).json({ message: "Server error" });
  }
});

// GET /api/listings/mine  (logged-in user's ads) - protected
router.get("/mine", authMiddleware, async (req, res) => {
  try {
    const listings = await Listing.find({ user: req.user._id }).sort({
      createdAt: -1,
    });

    res.json(listings);
  } catch (err) {
    console.error("Get my listings error:", err.message);
    res.status(500).json({ message: "Server error" });
  }
});

// PATCH /api/listings/:id/status  (mark sold/active) - protected
router.patch("/:id/status", authMiddleware, async (req, res) => {
  try {
    const { status } = req.body; // "active" or "sold"

    if (!["active", "sold"].includes(status)) {
      return res.status(400).json({ message: "Invalid status" });
    }

    const listing = await Listing.findById(req.params.id);
    if (!listing) {
      return res.status(404).json({ message: "Listing not found" });
    }

    // owner check
    if (listing.user.toString() !== req.user._id.toString()) {
      return res
        .status(403)
        .json({ message: "Not allowed to change status of this ad" });
    }

    listing.status = status;
    await listing.save();

    res.json(listing);
  } catch (err) {
    console.error("Update status error:", err.message);
    res.status(500).json({ message: "Server error" });
  }
});

// PUT /api/listings/:id  (edit own ad) - protected
router.put("/:id", authMiddleware, async (req, res) => {
  try {
    const { title, description, price, category, images } = req.body;

    const listing = await Listing.findById(req.params.id);
    if (!listing) {
      return res.status(404).json({ message: "Listing not found" });
    }

    // owner check
    if (listing.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not allowed to edit this ad" });
    }

    listing.title = title ?? listing.title;
    listing.description = description ?? listing.description;
    listing.price = price ?? listing.price;
    listing.category = category ?? listing.category;
    listing.images = images ?? listing.images;

    await listing.save();

    res.json(listing);
  } catch (err) {
    console.error("Update listing error:", err.message);
    res.status(500).json({ message: "Server error" });
  }
});

// DELETE /api/listings/:id  (delete own ad) - protected
router.delete("/:id", authMiddleware, async (req, res) => {
  try {
    const listing = await Listing.findById(req.params.id);

    if (!listing) {
      return res.status(404).json({ message: "Listing not found" });
    }

    // owner check
    if (listing.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not allowed to delete this ad" });
    }

    await listing.deleteOne();

    res.json({ message: "Listing deleted" });
  } catch (err) {
    console.error("Delete listing error:", err.message);
    res.status(500).json({ message: "Server error" });
  }
});

// GET /api/listings/:id  (single ad)
router.get("/:id", async (req, res) => {
  try {
    const listing = await Listing.findById(req.params.id).populate(
      "user",
      "name phone"
    );

    if (!listing) {
      return res.status(404).json({ message: "Listing not found" });
    }

    res.json(listing);
  } catch (err) {
    console.error("Get listing error:", err.message);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;