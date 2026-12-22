// routes for /, /login, /register, /logout
const express = require("express");
const router = express.Router();
const isLoggedin = require("../middleware/isLoggedin");
const { validateRequest } = require("../helpers/validateRequest");
const { userSchema, loginSchema } = require("./userSchema");
const { authLimiter } = require("../middleware/rateLimiter");

const {
  getHome,
  getLogin,
  getLogout,
  registerUser,
  loginUser,
  getProfile,
} = require("../controllers/authController");

//All Routes
router.get("/", getHome);
router.get("/login", getLogin);

router.get("/logout", getLogout);

router.post("/register", authLimiter, validateRequest(userSchema), registerUser);

router.post("/login", authLimiter, validateRequest(loginSchema), loginUser);

router.get("/profile", isLoggedin, getProfile);

module.exports = router;
