require("dotenv").config();
const mongoose = require("mongoose");
const Product = require("./models/product");
const sampleProducts = [
  { name: "yellow gown", category: "western", price: 799, image: "/images/yellow_gown.jpg.PNG" },
  { name: "Pakistani Churidar Set", category: "Cotton kurta sets", price: 1899, image: "/images/lavender_top.jpg.PNG" },
  { name: "Cotton Salwar Suit", category: "western", price: 1499, image: "/images/lavender_top.jpg.PNG" }
];


async function seed() {
  await mongoose.connect(process.env.MONGO_URI);
  await Product.deleteMany({});
  await Product.insertMany(sampleProducts);
  console.log("Sample products added");
  process.exit();
}

seed();