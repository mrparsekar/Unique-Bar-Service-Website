const express = require("express");
const multer = require("multer");
const path = require("path");
const GalleryItem = require("../models/GalleryItem");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

const storage = multer.diskStorage({
  destination(req, file, cb) {
    cb(null, path.join(__dirname, "..", "uploads"));
  },
  filename(req, file, cb) {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    const ext = path.extname(file.originalname);
    cb(null, "gallery-" + uniqueSuffix + ext);
  }
});

const upload = multer({ storage });

// Public: GET /api/gallery
router.get("/", async (req, res, next) => {
  try {
    const items = await GalleryItem.find().sort({ createdAt: -1 });
    res.json(items);
  } catch (err) {
    next(err);
  }
});

// Admin: POST /api/gallery
router.post("/", authMiddleware, upload.single("image"), async (req, res, next) => {
  try {
    if (!req.file) return res.status(400).json({ message: "Image is required" });

    const { caption, category } = req.body;
    const imageUrl = "/uploads/" + req.file.filename;

    const item = await GalleryItem.create({ imageUrl, caption, category });
    res.status(201).json(item);
  } catch (err) {
    next(err);
  }
});

// Admin: DELETE /api/gallery/:id
router.delete("/:id", authMiddleware, async (req, res, next) => {
  try {
    await GalleryItem.findByIdAndDelete(req.params.id);
    res.json({ message: "Gallery item deleted" });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
