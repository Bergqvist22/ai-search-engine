import React, { useState } from "react";
import Chatbox from "../components/chatbox";
import NavBarChatPage from "../components/navBarChatPage";
import "./chatpage.css";


const Chatpage = () => {
  // Remember each message so the list can be rendered by Chatbox.
  const [messages, setMessages] = useState([]);

  // Receives a new message from Chatbox and appends it to the list.
  const handleSend = (text) => {
    if (!text.trim()) return; // ignore blank messages
    setMessages((prev) => [...prev, { text, sender: "user" }]);
  };

  return (
    <div className="chatbox">
      <NavBarChatPage />
      {/* Pass down both the messages and the handler so Chatbox can stay focused on UI. */}
      <Chatbox 
      handleSend={handleSend} 
      messages={messages} 
      />
    </div>
  );
};

export default Chatpage;
