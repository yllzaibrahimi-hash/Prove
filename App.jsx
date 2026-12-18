import React, { useState } from "react";
import { items } from "./data.js";
import { matches, calculate } from "./logic.js";

function Card({ item }) {
  return <article className="card">
    <h2>{item.title}</h2>
    <p>Vende të lira: {item.vende}</p>
    <p>Vende pas rezervimit për dy persona: {calculate(item)}</p>
  </article>;
}

export default function App() {
  // TODO: krijo state dhe zëvendëso listën bosh me filtrimin
  const [query, setQuery] = useState("");
  const shown = items.filter(item => matches(item, query));
  return <main>
    <h1>Punëtoritë me vende të lira</h1>
    <label>Kërko <input value={query} onChange={e => setQuery(e.target.value)} /></label>
    <p>Rezultate: {shown.length}</p>
    {shown.length === 0 && <p>Nuk ka rezultate</p>}
    <div className="grid">
      {shown.map(item => <Card key={item.id} item={item} />)}
    </div>
  </main>;
}