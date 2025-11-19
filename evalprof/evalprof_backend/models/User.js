import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const userSchema = new mongoose.Schema(
  {
    name: { 
      type: String, 
      required: [true, "Name is required"],
      trim: true,
      minLength: [2, "Name must be at least 2 characters long"],
      maxLength: [50, "Name cannot exceed 50 characters"]
    },
    email: { 
      type: String, 
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, "Please enter a valid email"]
    },
    password: { 
      type: String, 
      required: [true, "Password is required"],
      minLength: [6, "Password must be at least 6 characters long"]
    },
    institution: { 
      type: String, 
      required: [true, "Institution is required"],
      trim: true
    },
    subject: { 
      type: String, 
      required: [true, "Subject is required"],
      trim: true
    },
    academicLevel: { 
      type: String, 
      required: [true, "Academic level is required"],
      enum: {
        values: ["Undergraduate", "Postgraduate", "PhD", "Faculty", "Researcher"],
        message: "Academic level must be one of: Undergraduate, Postgraduate, PhD, Faculty, Researcher"
      }
    },
    avatarUrl: { 
      type: String,
      default: null,
      validate: {
        validator: function(url) {
          if (!url) return true; // Optional field
          const urlPattern = /^(https?:\/\/.*\.(?:png|jpg|jpeg|gif|webp))$/i;
          return urlPattern.test(url);
        },
        message: "Avatar URL must be a valid image URL (png, jpg, jpeg, gif, webp)"
      }
    },
    role: { 
      type: String, 
      enum: ["Student", "Lecturer", "Researcher", "Administrator"], 
      default: "Student" 
    },
    online: { 
      type: Boolean, 
      default: false 
    },
    isVerified: {
      type: Boolean,
      default: false
    },
    lastActive: {
      type: Date,
      default: Date.now
    }
  },
  { 
    timestamps: true,
    toJSON: {
      transform: function(doc, ret) {
        delete ret.password;
        delete ret.__v;
        return ret;
      }
    }
  }
);

// Password hashing middleware
userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  
  try {
    const salt = await bcrypt.genSalt(12);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error);
  }
});

// Update lastActive timestamp before save
userSchema.pre("save", function (next) {
  this.lastActive = new Date();
  next();
});

// Password comparison method
userSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

// Check if user is currently active (within last 15 minutes)
userSchema.methods.isCurrentlyActive = function () {
  const fifteenMinutesAgo = new Date(Date.now() - 15 * 60 * 1000);
  return this.lastActive > fifteenMinutesAgo;
};

// Static method to find by email (case insensitive)
userSchema.statics.findByEmail = function(email) {
  return this.findOne({ email: new RegExp(`^${email}$`, 'i') });
};

// Virtual for user display name
userSchema.virtual('displayName').get(function() {
  return this.name.trim();
});

// Index for better query performance
userSchema.index({ email: 1 });
userSchema.index({ role: 1 });
userSchema.index({ academicLevel: 1 });
userSchema.index({ lastActive: -1 });

export default mongoose.model("User", userSchema);