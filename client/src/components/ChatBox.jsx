import {
  useEffect,
  useState
} from "react";

import socket from "../sockets/socket";

function ChatBox({
  discussionId,
  user
}) {

  const [message,
    setMessage] =
    useState("");

  const [messages,
    setMessages] =
    useState([]);

  useEffect(() => {

    socket.emit(
      "joinRoom",
      discussionId
    );

    socket.on(
      "receiveMessage",
      (msg) => {

        setMessages(
          (prev) => [
            ...prev,
            msg
          ]
        );

      }
    );

    return () =>
      socket.off(
        "receiveMessage"
      );

  }, []);

  const sendMessage =
    () => {

      if (!message.trim())
        return;

      socket.emit(
        "sendMessage",
        {
          roomId:
            discussionId,
          sender:
            user._id,
          senderName:
            user.name,
          message
        }
      );

      setMessage("");
    };

  return (

    <div className="chat-card">

      <div className="chat-top">

        Live Discussion Chat

      </div>

      <div className="chat-body">

        {
          messages.length === 0 && (

            <div
              style={{
                textAlign:
                  "center",
                color:
                  "gray"
              }}
            >
              No Messages Yet
            </div>

          )
        }

        {
          messages.map(
            (msg, index) => (

              <div
                key={index}
                className="chat-message"
              >

                <strong>
                  {msg.senderName ||
                    "User"}
                </strong>

                <p>
                  {msg.message}
                </p>

              </div>
            )
          )
        }

      </div>

      <div className="chat-bottom">

        <input
          type="text"
          placeholder="Type message..."
          value={message}
          onChange={(e) =>
            setMessage(
              e.target.value
            )
          }
        />

        <button
          className="send-btn"
          onClick={
            sendMessage
          }
        >
          Send
        </button>

      </div>

    </div>
  );
}

export default ChatBox;