const { Server } = require("socket.io");
const cookie = require("cookie");
const jwt = require("jsonwebtoken");
const aiService = require("../services/ai.service");
const messageModel = require("../models/message.model");

const initSocket = (httpServer) => {
  const io = new Server(httpServer);

  io.use((socket, next) => {
    const cookies = socket.handshake.headers?.cookie;
    const { token } = cookies ? cookie.parse(cookies) : {};
    if (!token) {
      return next(new Error("Authentication error"));
    }
    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      socket.user = decoded;
    } catch (error) {
      return next(new Error(error.message));
    }
    next();
  });

  io.on("connection", (socket) => {
    console.log("User connected");

    socket.on("ai-message", async (message) => {
      //   const result = await aiService.generateResult(message);
      try {
        await messageModel.create({
          chat: message.chat,
          user: socket.user.id,
          role: "user",
          text: message.text,
        });
      } catch (error) {
        console.log("error", error.message);
      }

      const history = await messageModel
        .find({
          chat: message.chat,
        })
        history.map((message) => ({
          role: message.role,
          parts: [{ text: message.text }],
        }))
        // <-- Parentheses close here

      const result = await aiService.generateResultStream(history, (text) => {
        socket.emit("ai-response", {
          chat: message.chat,
          text,
        });
      });
      await messageModel.create({
        chat: message.chat,
        user: socket.user.id,
        role: "model",
        text: result,
      });
    });

    socket.on("disconnect", () => {
      console.log("User disconnected");
    });
  });
};

module.exports = initSocket;
