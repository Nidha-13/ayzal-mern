const express = require("express");
const Product = require("../models/product");

const router = express.Router();

// GET all products
router.get("/", async (req, res) => {
  try {
    // Fixed: Changed lowercase 'product' to uppercase 'Product'
    const products = await Product.find(); 
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET one product by id
router.get("/:id", async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.json(product);
  } catch (err) {
    // Tip: Invalid MongoDB ObjectIDs will trigger a 'CastError' here
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
