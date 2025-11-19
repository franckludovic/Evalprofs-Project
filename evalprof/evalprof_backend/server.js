// server.js
import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import http from "http";
import connectDB from "./config/db.js";
import { initSocketServer } from "./socket/socketServer.js";

// Route imports (ES Module style)
import authRoutes from "./routes/authRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import courseRoutes from "./routes/courseRoutes.js";
import evaluationRoutes from "./routes/evaluationRoutes.js";
import correctionRoutes from "./routes/correctionRoutes.js";
import friendRoutes from "./routes/friendRoutes.js";
import dashboardRoutes from "./routes/dashboardRoutes.js";
import conversationsRoutes from "./routes/conversationsRoutes.js";
import messageRoutes from "./routes/messageRoutes.js";

// Load environment variables and connect to DB
dotenv.config();
await connectDB(process.env.MONGO_URI);

const app = express();
const server = http.createServer(app);
const PORT = process.env.PORT || 5000;

// ====== Middleware ======
app.use(cors());
app.use(express.json());

// ====== Routes ======
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/courses", courseRoutes);
app.use("/api/evaluations", evaluationRoutes);
app.use("/api/corrections", correctionRoutes);
app.use("/api/friends", friendRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/conversation", conversationsRoutes);
app.use("/api/message", messageRoutes);

// ====== Socket.io ======
initSocketServer(server);

// ====== Start Server ======
server.listen(PORT, () => {
  console.log(`🚀 EvalProfs backend running on: http://localhost:${PORT}. `);
});