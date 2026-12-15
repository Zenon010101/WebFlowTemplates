
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Templates from "./pages/Templates";
import Home from "./pages/Home";
import Editor from "./pages/Editor";
import About from "./pages/About";
import Login from "./pages/Login";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/templates" element={<Templates />} />
        <Route path="/login" element={<Login />} />
        <Route path="/editor/:templateId" element={<Editor />} />
        <Route path="/register" element={<div>Register page coming soon.</div>} />
             
        
      </Routes>

    </BrowserRouter>
  );
}

export default App;
