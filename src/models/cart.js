const mongoose = require("mongoose");

const cartSchema = new mongoose.Schema({
  totalPrice: {
    type: Number,
    required: true,
  },
});

const Cart = mongoose.model("Cart", cartSchema);
module.exports = Cart;