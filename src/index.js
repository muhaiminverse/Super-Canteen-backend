const mongoose = require("mongoose");
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

const myUserRouter = require("./routes/MyUserRoutes");
const cartRoute = require("./routes/cartRoute");
const stripeRoute = require("./routes/stripeRoute");

dotenv.config();


mongoose
  .connect(process.env.MONGODB_CONNECTION_STRING)
  .then(() => console.log("Connected to database!"))
  .catch((err) => { console.error("Failed to connect to MongoDB:", err); });


const app = express(); // Middleware setup
app.use(cors());
app.use(express.json()); // <-- Add this line to parse JSON bodies

// /api/my/user
app.use("/api/my/user", myUserRouter)
app.use("/api/cart", cartRoute);
app.use("/api/stripe", stripeRoute);

// Start the server
app.listen(7000, () => {
    console.log(`Server is running on port localhost:7000`);
});

