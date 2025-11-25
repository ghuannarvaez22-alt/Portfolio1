import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './Navbar';
import HomePage from './Homepage';
import AboutUs from './AboutUs';
import Projects from './Projects';
import Skills from './Skills';


export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-[#f9f8f3]">
        <Navbar />
        <Routes>
          {/* Home */}
          <Route path="/" element={<HomePage />} />

          {/* Products and Product Details */}
          <Route path="/skills" element={<Skills />} />
         
          {/* Contacts and About */}
          <Route path="/projects" element={<Projects />} />
          <Route path="/about" element={<AboutUs />} />
        </Routes>
      </div>
    </Router>

    
  );
}
