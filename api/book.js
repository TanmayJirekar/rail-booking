import { TRAINS, SEATS_PER_CLASS, bookings, booked, pnr } from "../lib/data.js";

// POST /api/book  { trainId, date, cls, passengers: [{name, age}] }
export default function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Use POST." });
  const { trainId, date, cls, passengers } = req.body || {};

  const train = TRAINS.find(t => t.id === trainId);
  if (!train) return res.status(404).json({ error: "Train not found." });
  if (!train.fare[cls]) return res.status(400).json({ error: "Choose a valid class." });
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date || "")) return res.status(400).json({ error: "Invalid travel date." });
  if (!Array.isArray(passengers) || passengers.length < 1 || passengers.length > 6)
    return res.status(400).json({ error: "Add 1 to 6 passengers." });
  for (const p of passengers) {
    if (!p.name || p.name.trim().length < 2) return res.status(400).json({ error: "Enter each passenger's name." });
    if (!(p.age >= 1 && p.age <= 120)) return res.status(400).json({ error: "Enter a valid age (1–120)." });
  }

  const key = `${trainId}|${date}|${cls}`;
  const taken = booked[key] || 0;
  if (taken + passengers.length > SEATS_PER_CLASS)
    return res.status(409).json({ error: `Only ${SEATS_PER_CLASS - taken} seats left in ${cls}.` });

  booked[key] = taken + passengers.length;
  const id = pnr();
  const booking = {
    pnr: id, trainId, trainName: train.name, from: train.from, to: train.to,
    date, cls, dep: train.dep, arr: train.arr,
    passengers: passengers.map((p, i) => ({
      name: p.name.trim(), age: Number(p.age), seat: `${cls}-${taken + i + 1}`,
    })),
    total: train.fare[cls] * passengers.length,
    status: "CONFIRMED",
    bookedAt: new Date().toISOString(),
  };
  bookings.set(id, booking);
  res.status(201).json(booking);
}
