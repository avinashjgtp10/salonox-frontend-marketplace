import { useEffect, useState } from "react";
import { AREAS, SERVICES, WHEN, salons, type Salon, type When } from "./salons";
import { config } from "./config";

type Tab = "Discover" | "Saved" | "Appointments";
interface Appointment { id: number; salonId: number; service: string; slot: string; }

function useStored<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const raw = localStorage.getItem(key);
      return raw ? (JSON.parse(raw) as T) : initial;
    } catch {
      return initial;
    }
  });
  useEffect(() => localStorage.setItem(key, JSON.stringify(value)), [key, value]);
  return [value, setValue] as const;
}

export default function App() {
  const [tab, setTab] = useState<Tab>("Discover");
  const [service, setService] = useState("");
  const [area, setArea] = useState("");
  const [when, setWhen] = useState<When>("Any time");
  const [applied, setApplied] = useState({ service: "", area: "", when: "Any time" as When });
  const [saved, setSaved] = useStored<number[]>("saved", []);
  const [appts, setAppts] = useStored<Appointment[]>("appts", []);

  const matches = (s: Salon) =>
    (!applied.service || s.services.includes(applied.service)) &&
    (!applied.area || s.area === applied.area) &&
    (applied.when === "Any time" || s.available.includes(applied.when));

  const toggleSave = (id: number) =>
    setSaved((c) => (c.includes(id) ? c.filter((x) => x !== id) : [...c, id]));

  const book = (s: Salon) => {
    const svc = applied.service || s.services[0];
    setAppts((a) => [...a, { id: Date.now(), salonId: s.id, service: svc, slot: s.nextSlot }]);
    setTab("Appointments");
  };

  const byId = (id: number) => salons.find((s) => s.id === id)!;
  const discover = salons.filter(matches);
  const list = tab === "Saved" ? salons.filter((s) => saved.includes(s.id)) : discover;

  const card = (s: Salon) => (
    <article className="card" key={s.id}>
      <div className="photo" style={{ background: s.gradient }}>
        <button
          className={"heart" + (saved.includes(s.id) ? " on" : "")}
          aria-label="Save salon"
          onClick={() => toggleSave(s.id)}
        >
          {saved.includes(s.id) ? "♥" : "♡"}
        </button>
      </div>
      <div className="info">
        <div className="row1">
          <h3>{s.name}</h3>
          <span className="rating">★ {s.rating} <small>({s.reviews})</small></span>
        </div>
        <p className="meta">{s.area} · from ₹{s.priceFrom}</p>
        <p className="tags">{s.services.join(" · ")}</p>
        <div className="row2">
          <span className="slot">Next: {s.nextSlot}</span>
          <button className="book" onClick={() => book(s)}>Book</button>
        </div>
      </div>
    </article>
  );

  return (
    <>
      <header className="top">
        <div className="brand">
          <span className="logo">‹›<b>{config.appName.toLowerCase()}</b></span>
          <span className="demo">
            <i /> DEMO MODE{config.env !== "production" && ` · ${config.env.toUpperCase()}`}
          </span>
        </div>
        <nav>
          {(["Discover", "Saved", "Appointments"] as Tab[]).map((t) => (
            <button key={t} className={t === tab ? "active" : ""} onClick={() => setTab(t)}>
              {t}
              {t === "Saved" && saved.length > 0 && <em>{saved.length}</em>}
              {t === "Appointments" && appts.length > 0 && <em>{appts.length}</em>}
            </button>
          ))}
        </nav>
      </header>

      <div className="page">
        {tab === "Discover" && (
          <>
            <section className="hero">
              <h1>Book the look, not just the chair.</h1>
              <p>
                Finished work from {salons.length} salons across Bengaluru — find a time, or find the
                person who cut it.
              </p>
              <form
                className="search"
                onSubmit={(e) => {
                  e.preventDefault();
                  setApplied({ service, area, when });
                }}
              >
                <label>
                  <span>SERVICE</span>
                  <select value={service} onChange={(e) => setService(e.target.value)}>
                    <option value="">Any service</option>
                    {SERVICES.map((x) => <option key={x}>{x}</option>)}
                  </select>
                </label>
                <label>
                  <span>AREA</span>
                  <select value={area} onChange={(e) => setArea(e.target.value)}>
                    <option value="">All of Bengaluru</option>
                    {AREAS.map((x) => <option key={x}>{x}</option>)}
                  </select>
                </label>
                <label>
                  <span>WHEN</span>
                  <select value={when} onChange={(e) => setWhen(e.target.value as When)}>
                    {WHEN.map((x) => <option key={x}>{x}</option>)}
                  </select>
                </label>
                <button type="submit">Search</button>
              </form>
            </section>

            <section>
              <div className="heading">
                <h2>
                  Available near you <small>{applied.when === "Any time" ? "Today" : applied.when} · Bengaluru</small>
                </h2>
                <a
                  href="#all"
                  onClick={(e) => {
                    e.preventDefault();
                    setService(""); setArea(""); setWhen("Any time");
                    setApplied({ service: "", area: "", when: "Any time" });
                  }}
                >
                  See all salons
                </a>
              </div>
              {list.length ? <div className="grid">{list.map(card)}</div> : <p className="empty">No salons match. Try different filters.</p>}
            </section>
          </>
        )}

        {tab === "Saved" && (
          <section>
            <div className="heading"><h2>Saved salons</h2></div>
            {list.length ? <div className="grid">{list.map(card)}</div> : <p className="empty">Nothing saved yet — tap the heart on a salon.</p>}
          </section>
        )}

        {tab === "Appointments" && (
          <section>
            <div className="heading"><h2>Your appointments</h2></div>
            {appts.length === 0 && <p className="empty">No appointments yet.</p>}
            <div className="appts">
              {appts.map((a) => (
                <div className="appt" key={a.id}>
                  <div>
                    <strong>{byId(a.salonId).name}</strong>
                    <p>{a.service} · {a.slot}</p>
                  </div>
                  <button onClick={() => setAppts((x) => x.filter((y) => y.id !== a.id))}>Cancel</button>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  );
}
