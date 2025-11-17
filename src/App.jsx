import { Routes, Route } from "react-router-dom";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Countrycard from "./components/Countrycard.jsx";
import Home from "./Pages/Home.jsx";
import Countries from "./Pages/Countries.jsx";
import CountryDetail from "./Pages/CountryDetail.jsx";
import About from "./Pages/About.jsx";
import Contact from "./Pages/Contact.jsx";

import "./App.css";

export default function App() {
  return (
    <div className="app">
      <Header />

      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/countries" element={<Countries />} />
          <Route path="/country/:cca3" element={<CountryDetail />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}




// import React, { Suspense, lazy } from "react";
// import Header from "./components/Header.jsx";
// import Footer from "./components/Footer.jsx";
// import countrycard from "./components/countryard.jsx";
// import { Routes, Route } from "react-router-dom";

// // Lazy Loaded Pagesnpm run dev

// const Home = lazy(() => import("./Pages/Home.jsx"));
// const Countries = lazy(() => import("./Pages/Countries.jsx"));
// const CountryDetail = lazy(() => import("./Pages/CountryDetail.jsx"));
// const About = lazy(() => import("./Pages/About.jsx"));
// const Contact = lazy(() => import("./Pages/Contact.jsx"));

// export default function App() {
//   return (
//     <div className="app">
//       <Header />

//       <main className="container">
//         <div className="app-shell">
//           <Suspense fallback={<div className="loading">Loading…</div>}>
//             <Routes>
//               <Route path="/" element={<Home />} />
//               <Route path="/countries" element={<Countries />} />
//               <Route path="/country/:cca3" element={<CountryDetail />} />
//               <Route path="/about" element={<About />} />
//               <Route path="/contact" element={<Contact />} />
//             </Routes>
//           </Suspense>
//         </div>
//       </main>

//       <Footer />
//     </div>
//   );
// }
