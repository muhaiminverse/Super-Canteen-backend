const express = require("express");
const MyUserController = require("../controllers/MyUserController");
const { jwtCheck } = require("../middleware/auth");

const router = express.Router();

// /api/my/user

router.post("/", jwtCheck, MyUserController.createCurrentUser);


module.exports = router;