const express = require("express");
const MyCartController = require("../controllers/MyCartController");
const { jwtCheck } = require("../middleware/auth");

const router = express.Router();

// /api/cart
router.post("/", jwtCheck, MyCartController.createCurrentCart);

module.exports = router;