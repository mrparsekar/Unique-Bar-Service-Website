const mongoose = require("mongoose");

const drinkSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    category: {
      type: String,
      enum: ["Cocktail", "Mocktail", "Goan Special", "Beer", "Whiskey", "Rum", "Vodka", "Other"],
      default: "Other"
    },
    subCategory: { type: String },
    description: { type: String },
    price: { type: Number },
    tags: [{ type: String }],
    imageUrl: { type: String },
    isFeatured: { type: Boolean, default: false },
    isActive: { type: Boolean, default: true }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Drink", drinkSchema);
