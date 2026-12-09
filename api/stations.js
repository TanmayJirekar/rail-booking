import { STATIONS } from "../lib/data.js";

export default function handler(req, res) {
  if (req.method !== "GET") return res.status(405).json({ error: "Use GET." });
  res.status(200).json(Object.entries(STATIONS).map(([code, name]) => ({ code, name })));
}
