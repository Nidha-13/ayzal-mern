const express = require("express");
const Product = require("../models/Product");
const Order = require("../models/Order");
const { protect, adminOnly } = require("../middleware/auth");

const router = express.Router();

router.post("/", protect, async (req, res) => {
  try {
    const { items, delivery } = req.body;

    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ message: "Your cart is empty" });
    }

    const d = delivery || {};
    const needed = ["fullName", "phone", "address", "city", "state", "pincode"];
    for (const field of needed) {
      if (!d[field] || !String(d[field]).trim()) {
        return res.status(400).json({ message: "Please fill in all delivery details" });
      }
    }
    if (!/^\d{10}$/.test(d.phone)) {
      return res.status(400).json({ message: "Phone number must be 10 digits" });
    }
    if (!/^\d{6}$/.test(d.pincode)) {
      return res.status(400).json({ message: "Pincode must be 6 digits" });
    }

    const orderItems = [];
    let total = 0;

    for (const item of items) {
      const qty = Number(item.qty);
      if (!Number.isInteger(qty) || qty < 1 || qty > 10) {
        return res.status(400).json({ message: "Invalid quantity" });
      }
      const product = await Product.findById(item.product);
      if (!product) {
        return res.status(400).json({ message: "A product in your cart no longer exists" });
      }
      orderItems.push({
        product: product._id,
        name: product.name,
        price: product.price,
        qty,
      });
      total += product.price * qty;
    }

    const order = await Order.create({
      user: req.user._id,
      items: orderItems,
      delivery: {
        fullName: d.fullName,
        phone: d.phone,
        address: d.address,
        city: d.city,
        state: d.state,
        pincode: d.pincode,
      },
      total,
    });

    res.status(201).json(order);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get("/mine", protect, async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get("/", protect, adminOnly, async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("user", "name email")
      .sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.put("/:id/status", protect, adminOnly, async (req, res) => {
  try {
    const allowed = Order.schema.path("status").enumValues;
    if (!allowed.includes(req.body.status)) {
      return res.status(400).json({ message: "Invalid status" });
    }
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );
    res.json(order);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});
module.exports = router;