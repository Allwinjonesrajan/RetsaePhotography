import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Components
import Navbar from "./Component/Navbar/Navbar";

// Pages
import Home from "./Pages/Home";
import About from "./Pages/About";
import Gallery from "./Pages/Gallery";
import Contact from "./Pages/Contact";

// Homepage Sections
import EngagementSection from "./HomePages/Engagement";
import PreweddingSection from "./HomePages/Prewedding";
import WeddingSection from "./HomePages/wedding"; // ✅ Capital W (fix)

// Styles
import "./App.css";

function App() {
  return (
    <Router>
      {/* Navbar always visible */}
      <Navbar />

      {/* Routes */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/engagement" element={<EngagementSection />} />
        <Route path="/prewedding" element={<PreweddingSection />} />
        <Route path="/wedding" element={<WeddingSection />} />
      </Routes>
    </Router>
  );
}

export default App;
