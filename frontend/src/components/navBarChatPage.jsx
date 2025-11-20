import React from "react";
import './navBarChatPage.css';

export default function NavBarChatPage() {
  return (
    <nav className="navbar-wrapper" aria-label="Chat page navigation">
      
      <div className="logo">
        <img src="src/images/cropped_circle_image.png" alt="LOGO" />
      </div>
      <div className="paragraph">
         <p>Chats</p>
      </div>
     
      <a className="nav-link" href="/chat">Chat 1</a>
      <a className="nav-link" href="/chat">Chat 2</a>
      <a className="nav-link" href="/chat">Chat 3</a>
    </nav>
  );
}


