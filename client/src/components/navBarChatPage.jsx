import React from "react";
import './navBarChatPage.css';

export default function NavBarChatPage() {
  return (
    <nav className="nav-bar-chat-page" aria-label="Chat page navigation">
      <a className="nav-link" href="/chat">Chat 1</a>
      <a className="nav-link" href="/chat">Chat 2</a>
      <a className="nav-link" href="/chat">Chat 3</a>
    </nav>
  );
}


