const Cart = require("../models/cart");

const createCurrentCart = async (req, res) => {
  try {
    const { totalPrice } = req.body;

    if (typeof totalPrice !== "number") {
      return res.status(400).json({ message: "Missing or invalid totalPrice" });
    }

    const newCart = new Cart({ totalPrice });

    await newCart.save();

    res.status(201).json(newCart.toObject());
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Error creating cart" });
  }
};

module.exports = { createCurrentCart };