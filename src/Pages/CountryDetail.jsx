import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

export default function CountryDetail() {
  const { cca3 } = useParams();
  const [country, setCountry] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!cca3) return;
    setLoading(true);
    fetch(`https://restcountries.com/v3.1/alpha/${cca3}`)
      .then(res => {
        if (!res.ok) throw new Error("Not found");
        return res.json();
      })
      .then(data => {
        const c = Array.isArray(data) ? data[0] : data;
        setCountry(c);
      })
      .catch(err => {
        console.warn(err);
        setCountry(null);
      })
      .finally(() => setLoading(false));
  }, [cca3]);

  if (loading) return <div className="center card">Loading…</div>;
  if (!country) return (
    <div className="center card">
      <h2>Country not found</h2>
      <Link to="/countries" className="btn btn-ghost">Back to countries</Link>
    </div>
  );

  const name = country.name?.common || cca3;
  const native = country.name?.nativeName ? Object.values(country.name.nativeName)[0].common : "";
  const capitals = country.capital?.join(", ") || "-";
  const area = country.area ? `${country.area.toLocaleString()} km²` : "-";
  const population = country.population ? country.population.toLocaleString() : "-";
  const languages = country.languages ? Object.values(country.languages).join(", ") : "-";
  const currencies = country.currencies ? Object.values(country.currencies).map(c=>c.name).join(", ") : "-";
  const mapLink = country.maps?.googleMaps || country.maps?.openStreetMaps || "";

  return (
    <article>
      <div className="row" style={{ gap: 20 }}>
        <div style={{ flex: 0.5 }}>
          <img src={country.flags?.svg || country.flags?.png} alt={`${name} flag`} style={{ width: "100%", borderRadius: 12 }} />
        </div>
        <div style={{ flex: 1 }}>
          <h1 className="h1">{name}</h1>
          <p className="lead">Native: {native}</p>

          <div className="card mt-8">
            <p><strong>Capital:</strong> {capitals}</p>
            <p><strong>Region / Subregion:</strong> {country.region} / {country.subregion || "-"}</p>
            <p><strong>Population:</strong> {population}</p>
            <p><strong>Area:</strong> {area}</p>
            <p><strong>Languages:</strong> {languages}</p>
            <p><strong>Currencies:</strong> {currencies}</p>
            {mapLink && <p><a className="btn btn-ghost" href={mapLink} target="_blank" rel="noreferrer">Open map</a></p>}
          </div>

          <div style={{ marginTop: 12 }}>
            <Link to="/countries" className="btn btn-ghost">Back</Link>
          </div>
        </div>
      </div>
    </article>
  );
}
