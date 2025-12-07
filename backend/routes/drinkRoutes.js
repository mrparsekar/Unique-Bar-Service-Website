const express = require("express");
const multer = require("multer");
const path = require("path");
const Drink = require("../models/Drink");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

const storage = multer.diskStorage({
  destination(req, file, cb) {
    cb(null, path.join(__dirname, "..", "uploads"));
  },
  filename(req, file, cb) {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    const ext = path.extname(file.originalname);
    cb(null, "drink-" + uniqueSuffix + ext);
  }
});

const upload = multer({ storage });

// Public: GET /api/drinks
router.get("/", async (req, res, next) => {
  try {
    const { category } = req.query;
    const filter = { isActive: true };
    if (category) filter.category = category;
    const drinks = await Drink.find(filter).sort({ createdAt: -1 });
    res.json(drinks);
  } catch (err) {
    next(err);
  }
});

// Admin: POST /api/drinks
router.post("/", authMiddleware, upload.single("image"), async (req, res, next) => {
  try {
    const { name, category, subCategory, description, price, tags, isFeatured } = req.body;
    let imageUrl = "";
    if (req.file) imageUrl = "/uploads/" + req.file.filename;

    const newDrink = await Drink.create({
      name,
      category,
      subCategory,
      description,
      price: price ? Number(price) : undefined,
      tags: tags ? tags.split(",").map(t => t.trim()) : [],
      imageUrl,
      isFeatured: isFeatured === "true" || isFeatured === true
    });

    res.status(201).json(newDrink);
  } catch (err) {
    next(err);
  }
});

// Admin: PUT /api/drinks/:id
router.put("/:id", authMiddleware, upload.single("image"), async (req, res, next) => {
  try {
    const update = { ...req.body };
    if (update.price) update.price = Number(update.price);
    if (update.tags) update.tags = update.tags.split(",").map(t => t.trim());
    if (update.isFeatured !== undefined) {
      update.isFeatured = update.isFeatured === "true" || update.isFeatured === true;
    }
    if (req.file) {
      update.imageUrl = "/uploads/" + req.file.filename;
    }

    const updated = await Drink.findByIdAndUpdate(req.params.id, update, { new: true });
    res.json(updated);
  } catch (err) {
    next(err);
  }
});

// Admin: DELETE /api/drinks/:id
router.delete("/:id", authMiddleware, async (req, res, next) => {
  try {
    await Drink.findByIdAndDelete(req.params.id);
    res.json({ message: "Drink deleted" });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
