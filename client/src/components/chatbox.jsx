import React from "react";
import "./chatbox.css";

const Chatbox = ({ input, setInput, onKeyDown, messages }) => {
  return (
    <div className="chat-wrapper">
      <div className="messages-container">
        {messages.map((msg, index) => (
          <div key={index} className="message">
            {msg.text}
          </div>
        ))}
      </div>

      <input
        type="text"
        placeholder="Ask anything"
        className="chat-input"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={onKeyDown}
      />
    </div>
  );
};

export default Chatbox;
