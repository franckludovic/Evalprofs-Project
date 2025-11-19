import User from "../models/User.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import dotenv from "dotenv";

dotenv.config();

// Utility: generate JWT
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET || "secret", {
    expiresIn: "7d",
  });
};

// REGISTER new user
export const registerUser = async (req, res, next) => {
  try {
    const {
      name,
      email,
      password,
      institution,
      subject,
      academicLevel,
      avatarUrl,
    } = req.body;

    // ===== 1. Validation =====
    if (!name || !email || !password || !institution || !subject || !academicLevel) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // ===== 2. Check existing user =====
    let userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: "User already exists" });
    }

    // ===== 4. Create user =====
    const user = await User.create({
      name,
      email,
      password,
      institution,
      subject,
      academicLevel,
      avatarUrl: avatarUrl || "",
    });

    // ===== 5. Respond with token =====
    res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      institution: user.institution,
      subject: user.subject,
      academicLevel: user.academicLevel,
      avatarUrl: user.avatarUrl,
      token: generateToken(user._id),
    });
  } catch (err) {
    next(err);
  }
};

// LOGIN user
export const loginUser = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    // Check for existing user
    const user = await User.findOne({ email }).select('+password');
    if (!user) return res.status(400).json({ message: "Invalid credentials" });

    // Compare password
    const isMatch = await bcrypt.compare(password, user.password || "");
    if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });

    // Return user info and token
    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      institution: user.institution,
      subject: user.subject,
      academicLevel: user.academicLevel,
      avatarUrl: user.avatarUrl,
      token: generateToken(user._id),
    });
  } catch (err) {
    next(err);
  }
};
