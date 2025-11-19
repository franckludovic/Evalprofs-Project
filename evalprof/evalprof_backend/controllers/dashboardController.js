import User from "../models/User.js";
import Course from "../models/Course.js";
import Evaluation from "../models/Evaluation.js";
import Correction from "../models/Correction.js";
import Friend from "../models/Friend.js";

// get dashboard data for current user
export const getDashboardData = async (req, res, next) => {
  try {
    const userId = req.user.id;

    // Get user profile
    const user = await User.findById(userId).select("name email avatarUrl role");

    // Get recent courses (last 3)
    const recentCourses = await Course.find({ ownerId: userId })
      .sort({ createdAt: -1 })
      .limit(3)
      .select("name level createdAt");

    // Get recent evaluations (last 3)
    const recentEvaluations = await Evaluation.find({ lecturer: userId })
      .populate("course", "name")
      .sort({ createdAt: -1 })
      .limit(3)
      .select("topic createdAt");

    // Get recent corrections (last 3)
    const recentCorrections = await Correction.find({ student: userId })
      .populate("evaluation", "topic")
      .sort({ createdAt: -1 })
      .limit(3)
      .select("score createdAt");

    // Get recent friends (last 3)
    const recentFriends = await Friend.find({
      $or: [{ userId }, { friendId: userId }],
      status: "accepted"
    })
    .populate("friendId userId", "name email")
    .sort({ updatedAt: -1 })
    .limit(3);

    // Get stats
    const totalCourses = await Course.countDocuments({ ownerId: userId });
    const totalEvaluations = await Evaluation.countDocuments({ lecturer: userId });
    const totalCorrections = await Correction.countDocuments({ student: userId });
    const totalFriends = await Friend.countDocuments({
      $or: [{ userId }, { friendId: userId }],
      status: "accepted"
    });

    // Mock usage data for chart (in real app, this would be aggregated from logs)
    const usageData = {
      evaluations: [140, 135, 160, 180, 200, 190, 210, 230, 240, 250, 260],
      courses: [90, 85, 100, 120, 140, 135, 150, 170, 180, 200, 220]
    };

    // Build recent activities
    const activities = [];

    // Add recent courses
    recentCourses.forEach(course => {
      activities.push({
        type: "course",
        title: "Course Uploaded",
        subtitle: course.name,
        time: course.createdAt
      });
    });

    // Add recent evaluations
    recentEvaluations.forEach(evaluation => {
      activities.push({
        type: "evaluation",
        title: "Evaluation Generated",
        subtitle: evaluation.topic,
        time: evaluation.createdAt
      });
    });

    // Add recent corrections
    recentCorrections.forEach(corr => {
      activities.push({
        type: "correction",
        title: "Correction Submitted",
        subtitle: corr.evaluation?.topic || "Unknown",
        time: corr.createdAt
      });
    });

    // Add recent friends
    recentFriends.forEach(friend => {
      const friendUser = friend.userId._id.toString() === userId ? friend.friendId : friend.userId;
      activities.push({
        type: "friend",
        title: "New Friend",
        subtitle: friendUser.name,
        time: friend.updatedAt
      });
    });

    // Sort activities by time (most recent first) and take top 5
    activities.sort((a, b) => new Date(b.time) - new Date(a.time));
    const recentActivities = activities.slice(0, 5);

    res.json({
      user,
      stats: {
        totalCourses,
        totalEvaluations,
        totalCorrections,
        totalFriends
      },
      recentActivities,
      usageData
    });
  } catch (err) {
    next(err);
  }
};
