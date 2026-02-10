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
    getData(text)
};

async function getData(text) {
const url = "http://127.0.0.1:5000/api/chat";

try {
  const response = await fetch(url, {
    method: "POST",
    headers: {"Content-Type": 'application/json'},
    body: JSON.stringify({message: text})});
  if (!response.ok) {
    throw new Error(`Response status: ${response.status}`);
  }
} catch (error) {
  console.error(error.message);
}


try {
    const data = await response.json(); 
} catch (error) {
    console.error(error)
}
    
console.log("Svar från backend:", data);

   
setMessages((prev) => [...prev, { text: data.response, sender: "bot" }]);

}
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
