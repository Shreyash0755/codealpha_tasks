const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
  cors: { origin: "*" },
});

io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  socket.on("join-room", (roomId) => {
    socket.join(roomId);
    socket.roomId = roomId;

    console.log(socket.id, "joined room", roomId);

    // Send existing users to new user
    const clients = [...io.sockets.adapter.rooms.get(roomId) || []]
      .filter(id => id !== socket.id);

    socket.emit("all-users", clients);

    // Notify others
    socket.to(roomId).emit("user-joined", socket.id);
  });

  // WebRTC signaling
  socket.on("signal", ({ to, signal }) => {
    io.to(to).emit("signal", {
      from: socket.id,
      signal,
    });
  });

  // File sharing
  socket.on("send-file", (file) => {
    socket.to(file.roomId).emit("file-received", file);
  });

  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id);

    if (socket.roomId) {
      socket.to(socket.roomId).emit("user-left", socket.id);
    }
  });
});

server.listen(5000, () => {
  console.log("Server running on port 5000");
});
