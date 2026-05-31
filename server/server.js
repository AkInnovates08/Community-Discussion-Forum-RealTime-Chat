require("dotenv").config();

const express = require("express");
const cors = require("cors");
const http = require("http");

const { Server } =
  require("socket.io");

const connectDB =
  require("./config/db");

const authRoutes =
  require("./routes/authRoutes");

const discussionRoutes =
  require("./routes/discussionRoutes");

const commentRoutes =
  require("./routes/commentRoutes");

const socketHandler =
  require("./sockets/socketHandler");

connectDB();

const app = express();

app.use(cors());

app.use(express.json());

app.use("/api/auth", authRoutes);

app.use(
  "/api/discussions",
  discussionRoutes
);

app.use(
  "/api/comments",
  commentRoutes
);

const server =
  http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*"
  }
});

socketHandler(io);

const PORT =
  process.env.PORT || 5000;

server.listen(PORT, () => {
  console.log(
    `Server running on port ${PORT}`
  );
});