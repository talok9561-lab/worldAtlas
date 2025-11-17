
import { NavLink } from "react-router-dom";

export default function Header() {
  return (
    <header className="header">
      <div className="container nav-container">
        <NavLink to="/" className="brand-link">
          <div className="logo"></div>
          <span>WorldAtlas</span>
        </NavLink>

        <nav className="nav-links">
          <ul>
            <li><NavLink to="/" end>Home</NavLink></li>
            <li><NavLink to="/countries">Countries</NavLink></li>
            <li><NavLink to="/about">About</NavLink></li>
            <li><NavLink to="/contact">Contact</NavLink></li>
          </ul>
        </nav>
      </div>
    </header>
  );
}




// import React, { useState, useEffect } from "react";
// import { NavLink, useLocation } from "react-router-dom";

// export default function Header() {
//   const [open, setOpen] = useState(false);
//   const location = useLocation();
//   useEffect(() => setOpen(false), [location]);

//   return (
//     <header className="header navbar card" role="banner" style={{ background: "#000" }}>
//       <div className="container nav-container">
//         <div className="brand">
//           <span className="logo" aria-hidden="true" />
//           <NavLink to="/" className="brand-link">WorldAtlas</NavLink>
//         </div>

//         <nav className={`nav-links ${open ? "active" : ""}`} role="navigation" aria-label="Primary">
//           <ul>
//             <li><NavLink to="/">Home</NavLink></li>
//             <li><NavLink to="/countries">Countries</NavLink></li>
//             <li><NavLink to="/about">About</NavLink></li>
//             <li><NavLink to="/contact">Contact</NavLink></li>
//           </ul>
//         </nav>

//         <div className="row" style={{ gap: 8 }}>
//           <button className="btn icon-btn btn-ghost" aria-label="Search (placeholder)">🔍</button>

//           <button
//             className="menu-btn icon-btn btn-ghost"
//             aria-expanded={open}
//             aria-label={open ? "Close menu" : "Open menu"}
//             onClick={() => setOpen(s => !s)}
//           >
//             {open ? "✕" : "☰"}
//           </button>
//         </div>
//       </div>
//     </header>
//   );
// }
