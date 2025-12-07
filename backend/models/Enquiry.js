const mongoose = require("mongoose");

const enquirySchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    eventType: { type: String, required: true },
    dateLocation: { type: String },
    guests: { type: Number },
    message: { type: String },
    status: { type: String, enum: ["new", "in-progress", "closed"], default: "new" }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Enquiry", enquirySchema);
