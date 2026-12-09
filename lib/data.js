// Mock data + in-memory booking store.
// NOTE: Vercel functions are stateless; bookings in memory may disappear between
// invocations. Swap `bookings` for Vercel KV / Upstash Redis / Postgres for real use.

export const STATIONS = {
  NK: "Nashik Road", CSMT: "Mumbai CSMT", PUNE: "Pune Jn", NGP: "Nagpur",
  BPL: "Bhopal Jn", NDLS: "New Delhi", BCT: "Mumbai Central", ADI: "Ahmedabad Jn",
};

export const TRAINS = [
  { id: "12110", name: "Manmad–CSMT Panchavati Exp", from: "NK", to: "CSMT", dep: "07:05", arr: "10:55", fare: { SL: 190, "3A": 520, "2A": 740 } },
  { id: "11402", name: "Nandigram Express", from: "CSMT", to: "NK", dep: "17:30", arr: "21:15", fare: { SL: 190, "3A": 520, "2A": 740 } },
  { id: "12125", name: "Pragati Express", from: "PUNE", to: "CSMT", dep: "07:15", arr: "10:50", fare: { SL: 160, "3A": 450, "2A": 640 } },
  { id: "12296", name: "Sanghamitra Express", from: "PUNE", to: "NGP", dep: "14:10", arr: "04:30", fare: { SL: 520, "3A": 1380, "2A": 1980 } },
  { id: "12137", name: "Punjab Mail", from: "CSMT", to: "NDLS", dep: "19:40", arr: "21:10", fare: { SL: 760, "3A": 2050, "2A": 2940 } },
  { id: "12933", name: "Karnavati Express", from: "BCT", to: "ADI", dep: "06:00", arr: "13:05", fare: { SL: 310, "3A": 830, "2A": 1190 } },
  { id: "12622", name: "Tamil Nadu Express", from: "NDLS", to: "BPL", dep: "22:30", arr: "09:40", fare: { SL: 450, "3A": 1190, "2A": 1710 } },
];

export const SEATS_PER_CLASS = 40;
export const bookings = globalThis.__bookings ??= new Map();
export const booked = globalThis.__booked ??= {}; // "trainId|date|cls" -> count

export const pnr = () => String(Math.floor(1e9 + Math.random() * 9e9));
