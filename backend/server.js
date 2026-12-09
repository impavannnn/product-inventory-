require("dotenv").config();

const express = require("express");
const cors = require("cors");
const db = require("./config/db");
const productRoutes = require("./routes/productRoutes");

const app = express();

app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());

app.use("/api/products", productRoutes);

app.get("/", (req, res) => {
  res.send("Inventory Backend is Running");
});

const PORT = process.env.PORT || 5000;

db.query("SELECT 1")
  .then(() => {
    console.log("MySQL connected successfully!");

    app.listen(PORT, "127.0.0.1", () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error("Database connection failed:", error.message);
    process.exit(1);
  });