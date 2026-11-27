require("dotenv").config();
const mongoose = require("mongoose");
const User = require("./models/User");

const email = process.argv[2];

async function run() {
  if (!email) {
    console.log("Usage: node makeAdmin.js email@example.com");
    process.exit(1);
  }
  await mongoose.connect(process.env.MONGO_URI);
  const user = await User.findOneAndUpdate(
    { email: email.toLowerCase() },
    { role: "admin" },
    { new: true }
  );
  console.log(user ? `${user.email} is now an admin` : "No user found with that email");
  process.exit();
}

run();