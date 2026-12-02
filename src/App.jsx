
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<div>About page coming soon.</div>} />
        <Route path="/templates" element={<div>Templates coming soon.</div>} />
        <Route path="/login" element={<div>Login page coming soon.</div>} />
        <Route path="/register" element={<div>Register page coming soon.</div>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
