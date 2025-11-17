const express = require("express");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../models/user.model");

const router = express.Router();

const signAccessToken = (userid) => {
  console.log("Signing Access Token for userId: ", userid);
  const token = jwt.sign({ sub: userid }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN,
  });
  console.log("token generated", token);
  return token;
};

// Register endpoint
router.post("/register", async (req, res) => {
  try {
    const { email, password, name } = req.body;
    if (!email || !password || !name) {
      return res
        .status(400)
        .json({ error: "email or password or name is missing" });
    }
    const exists = await User.findOne({ email });
    if (exists) {
      return res.status(400).json({ error: "User already exists" });
    }

    const passwordHash = await bcrypt.hash(password, 10);

    const user = await User.create({ email, name, passwordHash });
    if (user) {
      return res.status(201).json({ isReg: true });
    } else {
      return res.status(400).json({ error: "model validations failed" });
    }
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
});

// Signin endpoint
router.post("/signin", async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: "email or password is missing" });
    }
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ error: "email doesnt match our records" });
    }
    console.log("User found");
    console.log(user);
    const isPasswordMatch = await bcrypt.compare(password, user.passwordHash);
    if (isPasswordMatch) {
      console.log("User Authenticated");
      const token = signAccessToken(user._id);
      return res.json({ 
        token,
        user: {
          name: user.name,
          email: user.email,
          role: user.role,
          _id: user._id
        }
      });
    } else {
      return res.status(404).json({ error: "password wrong" });
    }
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
});

// Signout endpoint
router.get("/signout", (req, res) => {
  return res.status(200).json({ message: "signed out" });
});

module.exports = router;
