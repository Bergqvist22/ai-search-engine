import React from 'react'
import Chatbox from "../components/chatbox";
import NavBarChatPage from '../components/navBarChatPage';
const Chatpage = () => {
  return (
    <>
    <NavBarChatPage/>
    <div>
        <Chatbox/>
    </div>
    </>
  )
}

export default Chatpage