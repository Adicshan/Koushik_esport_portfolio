import { NavLink, Outlet, useLocation } from "react-router-dom";
import useFetch from "../hooks/useFetch.js";
import useTilt from "../hooks/useTilt.js";

const TABS = [
  { to: "/stats", label: "Stats" },
  { to: "/wins", label: "Wins" },
  { to: "/clips", label: "Clips" },
  { to: "/contact", label: "Contact" },
];

export default function Layout() {
  const { data: p, error } = useFetch("/player");
  const cardRef = useTilt();
  const { pathname } = useLocation();
  const index = Math.max(0, TABS.findIndex((t) => pathname.startsWith(t.to)));
  const initials = p
    ? p.realName.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase()
    : "…";

  return (
    <main>
      <div className="card" ref={cardRef}>
        <div className="top">
          <div className="avatar">{initials}</div>
          <h1>{p ? p.ign : "Loading"}</h1>
          <p>{p ? `${p.realName} · ${p.game} ${p.role}` : error || " "}</p>
          {p && <span className="pill">🏆 {p.rank} · {p.status}</span>}
        </div>

        <nav className="tabs">
          {TABS.map((t) => (
            <NavLink key={t.to} to={t.to}>{t.label}</NavLink>
          ))}
          <span className="bar" style={{ transform: `translateX(${index * 100}%)` }} />
        </nav>

        <div id="panels">
          <div className="panel" key={pathname}>
            <Outlet context={{ email: p?.email }} />
          </div>
        </div>
      </div>
    </main>
  );
}
