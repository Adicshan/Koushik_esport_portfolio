import { Routes, Route, Navigate } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import Stats from "./pages/Stats.jsx";
import Wins from "./pages/Wins.jsx";
import Clips from "./pages/Clips.jsx";
import Contact from "./pages/Contact.jsx";

// ---- Route settings ----
//  /          -> redirects to /stats
//  /stats     -> Stats page
//  /wins      -> Wins page
//  /clips     -> Clips page
//  /contact   -> Contact page
//  anything else -> redirects to /stats
export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Navigate to="/stats" replace />} />
        <Route path="stats" element={<Stats />} />
        <Route path="wins" element={<Wins />} />
        <Route path="clips" element={<Clips />} />
        <Route path="contact" element={<Contact />} />
        <Route path="*" element={<Navigate to="/stats" replace />} />
      </Route>
    </Routes>
  );
}
