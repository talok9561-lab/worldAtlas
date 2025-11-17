import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <section>
      <h1 className="h1">WorldAtlas</h1>
      <p className="lead">Fast, clean country guides — search, filter and read country details.</p>

      <div className="row mt-8">
        <div className="card" style={{ flex: 1 }}>
          <h2 className="h2">Browse Countries</h2>
          <p>Explore a full list of countries with flags, population, capital and more.</p>
          <Link to="/countries" className="btn btn-primary">View countries</Link>
        </div>

        <div className="card" style={{ flex: 1 }}>
          <h2 className="h2">About WorldAtlas</h2>
          <p>Short guides and useful facts about every country.</p>
          <Link to="/about" className="btn btn-ghost">About us</Link>
        </div>
      </div>
    </section>
  );
}
