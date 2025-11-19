import Friend from "../models/Friend.js";

// send friend request
export const sendRequest = async (req, res, next) => {
  try {
    const { friendId } = req.body;
    const relation = await Friend.create({ userId: req.user.id, friendId });
    res.status(201).json(relation);
  } catch (err) {
    next(err);
  }
};

// accept friend request
export const acceptRequest = async (req, res, next) => {
  try {
    const request = await Friend.findById(req.params.id);
    if (!request) return res.status(404).json({ message: "Request not found" });

    request.status = "accepted";
    await request.save();
    res.json(request);
  } catch (err) {
    next(err);
  }
};

// list friends
export const getFriends = async (req, res, next) => {
  try {
    const friends = await Friend.find({
      $or: [{ userId: req.user.id }, { friendId: req.user.id }],
      status: "accepted"
    }).populate("friendId userId", "name email");
    res.json(friends);
  } catch (err) {
    next(err);
  }
};

// get recent friend connections
export const getRecentFriends = async (req, res, next) => {
  try {
    const recentFriends = await Friend.find({
      $or: [{ userId: req.user.id }, { friendId: req.user.id }],
      status: "accepted"
    })
    .populate("friendId userId", "name email")
    .sort({ updatedAt: -1 })
    .limit(5);
    res.json(recentFriends);
  } catch (err) {
    next(err);
  }
};
