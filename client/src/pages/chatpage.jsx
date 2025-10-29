import React, { useState } from "react";
import Chatbox from "../components/chatbox";
import NavBarChatPage from "../components/navBarChatPage";
import "./chatpage.css";

const Chatpage = () => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim()) return;
    setMessages([...messages, { text: input, sender: "user" }]);
    setInput("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="chatbox">
      <NavBarChatPage />
      <Chatbox
        input={input}
        setInput={setInput}
        onKeyDown={handleKeyDown}
        messages={messages}
      />
    </div>
  );
};

export default Chatpage;
