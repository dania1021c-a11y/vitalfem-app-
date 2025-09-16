import React, { useState, useEffect } from "react";
import data from "./data.json";

const QR_TARGET = "https://vitalfem.vercel.app"; // replace with your Vercel URL after deploy

function QR({ url }) {
  const qrSrc = `https://chart.googleapis.com/chart?chs=300x300&cht=qr&chl=${encodeURIComponent(url)}`;
  return (
    <div className="qr">
      <img src={qrSrc} alt={"QR to " + url} />
      <p className="small">Escanea para abrir la app: {url}</p>
    </div>
  );
}

export default function App() {
  const [favorites, setFavorites] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("vf:favorites") || "[]");
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("vf:favorites", JSON.stringify(favorites));
  }, [favorites]);

  function toggleClub(code) {
    setFavorites(f => f.includes(code) ? f.filter(x=>x!==code) : [...f, code]);
  }

  return (
    <div className="app">
      <header className="header">
        <h1>VitalFem</h1>
        <p className="tag">Visibilidad al fútbol femenino</p>
      </header>

      <section className="card">
        <h2>Próximos partidos</h2>
        <ul>
          {data.matches.map(m => (
            <li key={m.id} className="match">
              <div><strong>{m.home} vs {m.away}</strong></div>
              <div>{m.date} · {m.stadium}</div>
            </li>
          ))}
        </ul>
      </section>

      <section className="card">
        <h2>Jugadoras destacadas</h2>
        <div className="players">
          {data.players.map(p => (
            <div key={p.id} className="player">
              <div className="player-name">{p.name}</div>
              <div>Club: {p.club}</div>
              <div>Rating: {p.rating}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="card">
        <h2>Estadios</h2>
        <ul>
          {data.stadiums.map(s => (
            <li key={s.id}>{s.name} — {s.city}</li>
          ))}
        </ul>
      </section>

      <section className="card">
        <h2>Elige tus clubes favoritos</h2>
        <div className="clubs">
          {data.clubs.map(c => (
            <button
              key={c.code}
              className={"club-btn " + (favorites.includes(c.code) ? "fav" : "")}
              onClick={() => toggleClub(c.code)}
            >
              {c.name}
            </button>
          ))}
        </div>
        <div className="small">Favoritos guardados localmente: {favorites.join(", ") || "—"}</div>
      </section>

      <section className="card">
        <h2>QR para la aplicación</h2>
        <QR url={QR_TARGET} />
        <p className="small">Después de desplegar en Vercel, reemplaza QR_TARGET en <code>src/App.jsx</code> con tu URL real.</p>
      </section>

      <footer className="footer">
        <div>VitalFem · Aumentando la visibilidad del fútbol femenino</div>
      </footer>
    </div>
  );
}