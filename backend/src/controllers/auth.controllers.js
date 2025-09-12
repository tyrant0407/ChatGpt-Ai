const userModel = require("../models/user.model");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const redisClient = require("../db/redis");

const registerController = async (req, res) => {
  const {
    userName,
    email,
    password,
    fullName: { firstName, lastName },
  } = req.body;
  const isAlreadyExists = await userModel.findOne({
    $or: [{ email: email }, { userName: userName }],
  });
  if (isAlreadyExists) {
    return res.status(400).json({ message: "User already exists" });
  }
  const hashedPassword = await bcrypt.hash(password, 10);
  const user = userModel.create({
    userName,
    email,
    password: hashedPassword,
    fullName: { firstName, lastName },
  });
  const token = jwt.sign(
    { id: user._id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: "1d" }
  );
  res.cookie("token", token);
  res.status(201).json({ user, message: "User created successfully" });
};

const loginController = async (req, res) => {
  const { email, password } = req.body;
  const user = await userModel.findOne({ email: email }).select("+password");

  if (!user) {
    return res.status(400).json({ message: "User not found" });
  }

  const isPasswordMatched = bcrypt.compare(password, user.password);
  if (!isPasswordMatched) {
    return res.status(400).json({ message: "Invalid password" });
  }

  const token = jwt.sign(
    { id: user._id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: "1d" }
  );
  res.cookie("token", token);
  res.status(200).json({ user, message: "User logged in successfully" });
};

const logoutController = async (req, res) => {
  const token = req.cookies.token;
  if (token) {
    await redisClient.set(`blacklist:${token}`, "true", "EX", 60 * 60 * 24);
  }
  res.clearCookie("token");
  res.status(200).json({ message: "User logged out successfully" });
};
module.exports = { registerController, loginController, logoutController };
