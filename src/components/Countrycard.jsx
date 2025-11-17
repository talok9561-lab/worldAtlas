import React from "react";
import { NavLink } from "react-router-dom";

export default function Countrycard({ country }) {
  return (
    <>
    <NavLink
      to={/country/${country?.cca3}}
      className="card media-card"
    <>
      <div className="media-thumb">
        <img
          src={country?.flags?.png}
          width="100%"
          alt={country?.name?.common}
        
      </div>
</>
      <h2 className="h2">{country?.name?.common}</h2>
      <p className="lead">Region: {country?.region}</p>
    </NavLink>
  );
}
</>




// import CountryCard from "./components/countryCard.jsx";
// import React from "react";
// import { Link } from "react-router-dom";

// export default function countrycard({ country }) {
//   const name = country.name?.common || country.name;
//   const cca3 = country.cca3 || country.ccn3 || name;
//   const flag = country.flags?.svg || country.flags?.png || country.flag || "";

//   return (
//     <article className="card media-card">
//       <Link to={`/country/${cca3}`} style={{ textDecoration: "none", color: "inherit", display: "flex", gap: 12 }}>
//         <div className="media-thumb center" style={{ width: 120, height: 84 }}>
//           {flag ? (
//             <img src={flag} alt={`${name} flag`} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
//           ) : (
//             <div style={{ fontWeight: 700 }}>{cca3}</div>
//           )}
//         </div>

//         <div className="col" style={{ justifyContent: "center" }}>
//           <strong>{name}</strong>
//           <small className="lead">Region: {country.region || "-"}</small>
//           <small className="lead">Population: {country.population?.toLocaleString() ?? "-"}</small>
//         </div>
//       </Link>
//     </article>
//   );
// }
