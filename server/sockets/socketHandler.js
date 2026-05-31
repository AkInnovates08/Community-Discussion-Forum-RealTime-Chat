const Message =
  require("../models/Message");

module.exports = (io) => {

  io.on("connection", (socket) => {

    console.log(
      "User Connected:",
      socket.id
    );

    socket.on(
      "joinRoom",
      (roomId) => {
        socket.join(roomId);

        console.log(
          `Joined Room ${roomId}`
        );
      }
    );

    socket.on(
      "sendMessage",
      async (data) => {

        const message =
          await Message.create({
            roomId: data.roomId,
            sender: data.sender,
            message: data.message
          });

        io.to(data.roomId).emit(
          "receiveMessage",
          message
        );
      }
    );

    socket.on(
      "disconnect",
      () => {
        console.log(
          "User Disconnected"
        );
      }
    );
  });

};