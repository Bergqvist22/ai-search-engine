import React, { useState } from "react";
import "./chatbox.css";

// Renders the conversation history and the text field the user types into.
const Chatbox = ({ messages, handleSend }) => {

  
  // Local copy of the current text so we can control the input element.
  const [input, setInput] = useState("");


  // When the user presses Enter, send the message instead of inserting a newline.
  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      sendInput();
    }
  };

  // Send the text to the parent, then clear the input box for the next message.
  const sendInput = () => {
    handleSend(input);
    setInput("");
  };

  return (
    <div className="chat-wrapper">
      <div className="messages-container">
        {messages.map((msg, index) => (
          <div key={index} className="message">
            {msg.text}
          </div>
        ))}
      </div>

  // Controlled text input: state stays in sync with what the user sees.
        {/* Controlled text input: React state mirrors whatever text is visible. */}
      <input
        type="text"
        placeholder="Ask anything"
        className="chat-input"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={handleKeyDown}
      />
    </div>
  );
};

export default Chatbox;
