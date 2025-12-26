const express = require("express");
const router = express.Router();
const { register, login, getLoggedInuser } = require("../controllers/auth.controller");
const auth = require("../middleware/auth.middleware");

router.post("/register", register);
router.post("/login", login);
router.get("/user-details", auth, getLoggedInuser);

module.exports = router;
