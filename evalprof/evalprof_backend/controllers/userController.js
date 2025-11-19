import User from "../models/User.js";

// get all users
export const getUsers = async (req, res, next) => {
  try {
    const users = await User.find().select("-__v");
    res.json(users);
  } catch (err) {
    next(err);
  }
};

// get one user
export const getUser = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id).select("-__v");
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json(user);
  } catch (err) {
    next(err);
  }
};

// get current authenticated user
export const getCurrentUser = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id).select("-__v");
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json(user);
  } catch (err) {
    next(err);
  }
};
