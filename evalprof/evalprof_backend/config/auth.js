import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

export const verifyToken = (token) => {
  try {
    if (!token) return null;

    // Clean token (remove 'Bearer ' if present)
    const cleaned = token.replace(/^Bearer\s+/i, "");
    const decoded = jwt.verify(cleaned, process.env.JWT_SECRET);

    return decoded; // Contains { id, iat, exp }
  } catch (error) {
    console.error("Token verification failed:", error.message);
    return null;
  }
};