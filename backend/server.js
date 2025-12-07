const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const path = require("path");

dotenv.config();

const connectDB = require("./config/db");
const { authRouter, ensureDefaultAdmin } = require("./routes/authRoutes");
const drinkRoutes = require("./routes/drinkRoutes");
const enquiryRoutes = require("./routes/enquiryRoutes");
const galleryRoutes = require("./routes/galleryRoutes");
const errorHandler = require("./middleware/errorMiddleware");

const app = express();

// Connect DB
connectDB().then(() => {
  ensureDefaultAdmin().catch(err => console.error("Error ensuring admin:", err));
});

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve uploads (images)
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Routes
app.use("/api/auth", authRouter);
app.use("/api/drinks", drinkRoutes);
app.use("/api/enquiries", enquiryRoutes);
app.use("/api/gallery", galleryRoutes);

// Health check
app.get("/", (req, res) => {
  res.send("Unique Bar Service API running");
});

// Error handler
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
