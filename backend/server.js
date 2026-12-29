const path = require("path");
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const placeRoutes = require("./routes/placeRoutes");
const authRoutes = require("./routes/authRoutes");
require("dotenv").config();

const app = express();
app.use(
  "/images",
  express.static(path.join(__dirname, "public", "images"))
);
app.use(cors());
app.use(express.json());

app.use("/api/places", placeRoutes);
app.use("/api/auth", authRoutes);

app.get("/", (req, res) => {
  res.json({
    message: "Heritage Backend is running successfully!"
  });
});

mongoose
  .connect(process.env.MONGODB_URI, {
    family: 4
  })
  .then(() => {
    console.log("MongoDB connected successfully");

    const PORT = process.env.PORT || 5000;

    app.listen(PORT, () => {
      console.log(`Heritage backend running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error("MongoDB connection failed:", error.message);
  });