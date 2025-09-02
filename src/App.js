import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/footer";

import Home from "./pages/home";
import About from "./pages/About";
import Academics from "./pages/Academics";
import Admissions from "./pages/admission";
import Events from "./pages/Events";
import Contact from "./pages/Contacts";

function App() {
  return (
    <Router>
      <Navbar />
      <div className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/About" element={<About />} />
          <Route path="/Academics" element={<Academics />} />
          <Route path="/admissions" element={<Admissions />} />
          <Route path="/Events" element={<Events />} />
          <Route path="/Contact" element={<Contact />} />
        </Routes>
      </div>
      <Footer />
    </Router>
  );
}

export default App;
