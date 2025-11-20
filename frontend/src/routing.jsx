import { Routes, Route } from "react-router-dom";
import App from "./App";
import Chatpage from "./pages/chatpage";
import { Link } from "react-router";

export default function Routing() {
  return (

    
    <Routes>
      <Route path="/" element={<App />} />
      <Route path="/chat" element={<Chatpage />} />
    </Routes>
  );
}
