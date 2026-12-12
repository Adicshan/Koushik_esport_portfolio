import { Router } from "express";
import { readFile } from "node:fs/promises";

const router = Router();
const file = new URL("../data/player.json", import.meta.url);

// Read the file on every request so edits show up without restarting.
async function load() {
  return JSON.parse(await readFile(file, "utf8"));
}

// GET /api/player   -> name, game, role, rank, status
router.get("/player", async (_req, res, next) => {
  try {
    const d = await load();
    res.json({ ...d.profile, email: d.email });
  } catch (e) { next(e); }
});

// GET /api/stats | /api/wins | /api/clips | /api/contact-info
const lists = { stats: "stats", wins: "wins", clips: "clips", "contact-info": "contact" };
for (const [path, key] of Object.entries(lists)) {
  router.get(`/${path}`, async (_req, res, next) => {
    try { res.json((await load())[key]); } catch (e) { next(e); }
  });
}

export default router;
