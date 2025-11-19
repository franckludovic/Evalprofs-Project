import { Server } from "socket.io";
import { verifyToken } from "../config/auth.js";
import Message from "../models/Messages.js";
import User from "../models/User.js";

/**
 * Initializes and manages the socket.io server
 * @param {http.Server} server - The Node HTTP server
 */
export const initSocketServer = (server) => {
  const io = new Server(server, {
    cors: {
      origin: "*", // adjust in production
      methods: ["GET", "POST"],
    },
  });

  io.on("connection", (socket) => {
    // Extract token from headers
    const token = socket.handshake.headers.authorization || "";
    const user = verifyToken(token);

    if (!user) {
      console.log("❌ Unauthorized socket connection attempt");
      socket.disconnect();
      return;
    }

    socket.user = user;
    console.log(`✅ User connected: ${user.id}`);

    // Join conversation
    socket.on("join", ({ conversationId }) => {
      if (conversationId) {
        socket.join(conversationId);
        console.log(`👥 User ${user.id} joined conversation ${conversationId}`);
      }
    });

    // Leave conversation
    socket.on("leave", ({ conversationId }) => {
      if (conversationId) {
        socket.leave(conversationId);
        console.log(`🚪 User ${user.id} left conversation ${conversationId}`);
      }
    });

    // Send message
    socket.on("send_message", async ({ conversationId, text }) => {
      if (!conversationId || !text) return;

      try {
        const msg = new Message({
          conversationId,
          senderId: user.id,
          text,
          createdAt: new Date(),
        });
        await msg.save();

        // Emit the message to all participants in the conversation
        io.to(conversationId).emit("message", {
          _id: msg._id,
          conversationId,
          senderId: msg.senderId,
          text,
          createdAt: msg.createdAt,
        });

        console.log(`💬 Message sent by ${user.id} in ${conversationId}`);
      } catch (err) {
        console.error("❌ Message save failed:", err.message);
      }
    });

    // On disconnect
    socket.on("disconnect", () => {
      console.log(`❎ User ${user.id} disconnected`);
    });
  });

  return io;
};

// export an initializer rather than executing on import
export default function initSocket(server) {
  return initSocketServer(server);
}
