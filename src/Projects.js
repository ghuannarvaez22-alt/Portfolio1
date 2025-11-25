import React from 'react';

export default function Projects() {
  return (
    
<div className="Skills">
  <div style={{ }}>
    <img src="/ecommerce.jpg" alt="CSS" className="rounded-xl shadow-md" />
    <p className="text5">
      This is our E-commerce Case Study. My part in this project
      <br /> was to create the Homepage with navbars using React.
    </p>
    <button
      onClick={() => window.open("/", "_blank")}
      style={{
        padding: "7px 10px", 
        fontSize: "0.8rem",
        backgroundColor: "#6e706eff",
        color: "white",
        border: "none",
        borderRadius: "5px",
        cursor: "pointer",
        marginTop: "5px",
        display: "block",   
        marginLeft: "auto",
        marginRight: "auto",
      }}
    >
      Visit Project
    </button>
  </div>


  <div style={{  }}>
    <img src="/fairtex2.jpg" alt="CSS" className="rounded-xl shadow-md" />
    <p className="text5">
      This is my Fairtex E-commerce I created this during sembreak
      <br /> I did this to master my skill in HTML, CSS and JavaScript
    </p>
    <button
      onClick={() => window.open("https://ghuannarvaez22-alt.github.io/Fairtex2/", "_blank")}
      style={{
        padding: "7px 10px",
        fontSize: "0.8rem",
        backgroundColor: "#6e706eff",
        color: "white",
        border: "none",
        borderRadius: "5px",
        cursor: "pointer",
        marginTop: "5px",
        display: "block", 
        marginLeft: "auto",
        marginRight: "auto",
      }}
    >
      Visit Project
    </button>
  </div>
</div>
  
  );
}
