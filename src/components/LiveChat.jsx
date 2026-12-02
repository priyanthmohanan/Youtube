import React from "react";
import ChatMessage from "./ChatMessage";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { addMessage } from "../utils/chatSlice";
import { generateRandomChatMessage } from "../utils/helper";
import { useState } from "react";

const LiveChat = () => {
  const [liveMessage, setLiveMessage] = useState("");
  const dispatch = useDispatch();
  const messages = useSelector((store) => store.chat.messages);

  useEffect(() => {
    const interval = setInterval(() => {
      dispatch(addMessage(generateRandomChatMessage()));
    }, 500);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <div className="p-2 ml-4 bg-slate-100 h-125 overflow-y-auto flex flex-col-reverse">
        {messages.map((chatMessage, index) => (
          <ChatMessage
            key={index}
            name={chatMessage.name}
            message={chatMessage.message}
          />
        ))}
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (liveMessage.trim()) {
            dispatch(addMessage({ name: "You", message: liveMessage }));
            setLiveMessage("");
          }
        }}
      >
        <div className="flex gap-1 mt-2 ml-4">
          <input
            type="text"
            className="border border-gray-400 p-2 w-full"
            placeholder="Type a message..."
            value={liveMessage}
            onChange={(e) => setLiveMessage(e.target.value)}
          />
          <button className="bg-blue-500 text-white p-2 rounded">Send</button>
        </div>
      </form>
    </>
  );
};

export default LiveChat;
