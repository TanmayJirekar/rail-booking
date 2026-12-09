import { bookings, booked } from "../lib/data.js";

// GET /api/booking?pnr=1234567890      -> look up
// DELETE /api/booking?pnr=1234567890   -> cancel
export default function handler(req, res) {
  const id = req.query.pnr;
  const b = bookings.get(id);
  if (!b) return res.status(404).json({ error: "No booking found for that PNR." });

  if (req.method === "GET") return res.status(200).json(b);
  if (req.method === "DELETE") {
    if (b.status === "CANCELLED") return res.status(409).json({ error: "Already cancelled." });
    b.status = "CANCELLED";
    booked[`${b.trainId}|${b.date}|${b.cls}`] -= b.passengers.length;
    return res.status(200).json(b);
  }
  res.status(405).json({ error: "Use GET or DELETE." });
}
