require("dotenv").config();
const mongoose = require("mongoose");
const Product = require("./models/Product");

const sampleProducts = [
  { name: "Stylish Cord Set", category: "Short Tops", price: 799, image: "" },
  { name: "Pakistani Churidar Set", category: "Churidars", price: 1899, image: "" },
  { name: "Cotton Salwar Suit", category: "Salwars", price: 1499, image: "" },
];

async function seed() {
  await mongoose.connect(process.env.MONGO_URI);
  await Product.deleteMany({});
  await Product.insertMany(sampleProducts);
  console.log("Sample products added");
  process.exit();
}

seed();