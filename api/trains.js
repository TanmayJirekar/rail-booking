import { TRAINS, STATIONS, SEATS_PER_CLASS, booked } from "../lib/data.js";

// GET /api/trains?from=NK&to=CSMT&date=2026-12-20
export default function handler(req, res) {
  if (req.method !== "GET") return res.status(405).json({ error: "Use GET." });
  const { from, to, date } = req.query;
  if (!STATIONS[from] || !STATIONS[to]) return res.status(400).json({ error: "Choose valid From and To stations." });
  if (from === to) return res.status(400).json({ error: "From and To stations must differ." });
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date || "")) return res.status(400).json({ error: "Choose a travel date." });

  const results = TRAINS.filter(t => t.from === from && t.to === to).map(t => ({
    ...t,
    fromName: STATIONS[t.from],
    toName: STATIONS[t.to],
    availability: Object.fromEntries(Object.keys(t.fare).map(c =>
      [c, SEATS_PER_CLASS - (booked[`${t.id}|${date}|${c}`] || 0)])),
  }));
  res.status(200).json({ date, results });
}
