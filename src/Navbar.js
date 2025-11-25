import React from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Navbar() {
  const location = useLocation();

  const linkStyle = (path) =>
    location.pathname === path ? 'text-[#4a503d] font-semibold' : 'hover:text-[#4a503d]';

return (
  
  <nav className="flex items-center justify-between px-8 py-5 bg-[#f9f8f3] shadow-sm">

    <div className="flex items-center gap-6 nav-links">
    <p className="p2">
         U1
      </p>
      
       <ul>
        <li><Link to="/" className={linkStyle("/")}>Home</Link></li>
        <li><Link to="/skills" className={linkStyle("/skills")}>Skills</Link></li>
        <li><Link to="/projects" className={linkStyle("/projects")}>Projects</Link></li>
        <li><Link to="/about" className={linkStyle("/about")}>About Us</Link></li>
      </ul>


    </div>
  </nav>
  
);
}
