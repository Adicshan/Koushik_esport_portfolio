import { Router } from "express";
import { readFile, writeFile } from "node:fs/promises";

const router = Router();
const file = new URL("../data/messages.json", import.meta.url);
const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// POST /api/contact  { name, email, message }
router.post("/contact", async (req, res, next) => {
  try {
    const { name = "", email = "", message = "" } = req.body || {};
    const n = String(name).trim();
    const e = String(email).trim();
    const m = String(message).trim();

    if (!n || n.length > 80) return res.status(400).json({ error: "Please enter your name." });
    if (!emailOk.test(e) || e.length > 120) return res.status(400).json({ error: "Please enter a valid email." });
    if (!m || m.length > 1000) return res.status(400).json({ error: "Message must be 1 to 1000 characters." });

    let list = [];
    try { list = JSON.parse(await readFile(file, "utf8")); } catch { /* first message */ }
    list.push({ name: n, email: e, message: m, date: new Date().toISOString() });
    await writeFile(file, JSON.stringify(list, null, 2));

    res.status(201).json({ ok: true });
  } catch (err) { next(err); }
});

export default router;
