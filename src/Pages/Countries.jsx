import React, { useEffect, useState } from "react";
import Countrycard from "../components/Countrycard.jsx";

export default function Countries() {
  const [countries, setCountries] = useState([]);

  useEffect(() => {
    fetch("https://restcountries.com/v3.1/all")
      .then((res) => res.json())
      .then((data) => setCountries(data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className="container">
      <h1 className="h1">Explore Countries</h1>

      <div className="grid">
        {countries.map((country) => (
          <Countrycard key={country.cca3} country={country} />
        ))}
      </div>
    </div>
  );
}


// import React, { useEffect, useState, useMemo } from "react";
// import CountryCard from "./components/CountryCard";

// export default function Countries() {
//   const [countries, setCountries] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [q, setQ] = useState("");
//   const [region, setRegion] = useState("");
//   const [page, setPage] = useState(1);
//   const perPage = 12;

//   useEffect(() => {
//     setLoading(true);
//     fetch("https://restcountries.com/v3.1/all")
//       .then(res => res.json())
//       .then(data => {
//         data.sort((a,b) => (a.name?.common || "").localeCompare(b.name?.common || ""));
//         setCountries(data);
//       })
//       .catch(err => console.error(err))
//       .finally(() => setLoading(false));
//   }, []);

//   const regions = useMemo(() => {
//     const s = new Set(countries.map(c => c.region).filter(Boolean));
//     return Array.from(s).sort();
//   }, [countries]);

//   const filtered = useMemo(() => {
//     return countries.filter(c => {
//       if (region && c.region !== region) return false;
//       const name = (c.name?.common || "").toLowerCase();
//       const capital = (c.capital?.[0] || "").toLowerCase();
//       const term = q.trim().toLowerCase();
//       if (!term) return true;
//       return name.includes(term) || capital.includes(term);
//     });
//   }, [countries, q, region]);

//   const pages = Math.max(1, Math.ceil(filtered.length / perPage));
//   const pageItems = filtered.slice((page-1)*perPage, page*perPage);

//   useEffect(() => { setPage(1); }, [q, region]);

//   return (
//     <section>
//       <h1 className="h1">Countries</h1>
//       <p className="lead">Data powered by Rest Countries API.</p>

//       <div style={{ display: "flex", gap: 12, alignItems: "center", margin: "16px 0", flexWrap: "wrap" }}>
//         <input
//           className="input"
//           placeholder="Search country (name or capital)..."
//           value={q}
//           onChange={(e) => setQ(e.target.value)}
//           style={{ minWidth: 220 }}
//         />
//         <select className="input" value={region} onChange={(e) => setRegion(e.target.value)}>
//           <option value="">All regions</option>
//           {regions.map(r => <option key={r} value={r}>{r}</option>)}
//         </select>
//       </div>

//       {loading ? <div className="center card">Loading countries…</div> : (
//         <>
//           <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(340px,1fr))", gap: 12 }}>
//             {pageItems.map(c => <CountryCard key={c.cca3 || c.ccn3 || c.name.common} country={c} />)}
//           </div>

//           <div className="row mt-8" style={{ justifyContent: "center" }}>
//             <button className="btn btn-ghost" onClick={() => setPage(p => Math.max(1, p-1))} disabled={page===1}>Prev</button>
//             <div style={{ padding: "8px 14px" }} className="badge">Page {page} / {pages}</div>
//             <button className="btn btn-ghost" onClick={() => setPage(p => Math.min(pages, p+1))} disabled={page===pages}>Next</button>
//           </div>
//         </>
//       )}
//     </section>
//   );
// }
