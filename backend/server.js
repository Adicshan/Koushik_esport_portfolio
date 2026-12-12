import express from "express";
import cors from "cors";
import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import playerRoutes from "./routes/player.js";
import contactRoutes from "./routes/contact.js";



const app = express();
const PORT = process.env.PORT || 5000;
const CLIENT_URL = "https://koushik-esport-portfolio.netlify.app" || "http://localhost:5173";


app.use(cors({ origin: CLIENT_URL }));
app.use(express.json({ limit: "10kb" }));


// ---- API routes ----
app.get("/api/health", (_req, res) => res.json({ status: "ok" }));
app.use("/api", playerRoutes);
app.use("/api", contactRoutes);
app.use("/api", (_req, res) => res.status(404).json({ error: "Not found" }));


app.get("/api/health", (_req,res)=> res.json({ status: "ok"}));
app.use("/api", playerRoutes);
app.use("/api", contactRoutes);

// ---- Serve the built frontend (after `npm run build` in /frontend) ----
const dist = fileURLToPath(new URL("../frontend/dist", import.meta.url));
if (existsSync(dist)) {
  app.use(express.static(dist));
  // Let React Router handle /stats, /wins, /clips, /contact on refresh
  app.get("*", (_req, res) => res.sendFile(`${dist}/index.html`));
}

// ---- Error handler ----
app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ error: "Something went wrong." });
});

app.listen(PORT, () => console.log(`API running on http://localhost:${PORT}`));


app.listen(PORT, ()=> console.log(`API RUNNING:${PORT}`));