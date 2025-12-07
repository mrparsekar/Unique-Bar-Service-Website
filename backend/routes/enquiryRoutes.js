const express = require("express");
const Enquiry = require("../models/Enquiry");
const authMiddleware = require("../middleware/authMiddleware");
const { sendEnquiryEmail } = require("../utils/emailService");

const router = express.Router();

// Public: POST /api/enquiries
router.post("/", async (req, res, next) => {
  try {
    const { name, email, phone, eventType, dateLocation, guests, message } = req.body;

    const enquiry = await Enquiry.create({
      name,
      email,
      phone,
      eventType,
      dateLocation,
      guests,
      message
    });

    sendEnquiryEmail(enquiry).catch(err =>
      console.error("Error sending enquiry email:", err.message)
    );

    res.status(201).json({ message: "Enquiry submitted", enquiry });
  } catch (err) {
    next(err);
  }
});

// Admin: GET /api/enquiries
router.get("/", authMiddleware, async (req, res, next) => {
  try {
    const { status } = req.query;
    const filter = {};
    if (status) filter.status = status;
    const enquiries = await Enquiry.find(filter).sort({ createdAt: -1 });
    res.json(enquiries);
  } catch (err) {
    next(err);
  }
});

// Admin: PATCH /api/enquiries/:id
router.patch("/:id", authMiddleware, async (req, res, next) => {
  try {
    const { status } = req.body;
    const updated = await Enquiry.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );
    res.json(updated);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
