// ─── Defibrillators ────────────────────────────────────────────────────────

export type DefibrillatorStatus = "functional" | "needs_check";

export interface Defibrillator {
  id: string;
  name: string;
  address: string;
  lat: number;
  lng: number;
  status: DefibrillatorStatus;
  lastChecked: string; // date string
}

export const defibrillators: Defibrillator[] = [
  {
    id: "def-1",
    name: "Κεντρική Πλατεία",
    address: "Πλ. Ελευθερίας, Ξάνθη",
    lat: 41.1413,
    lng: 24.888,
    status: "functional",
    lastChecked: "2026-04-10",
  },
  {
    id: "def-2",
    name: "Δημαρχείο Ξάνθης",
    address: "Πλ. Δημοκρατίας 1, Ξάνθη",
    lat: 41.1408,
    lng: 24.8867,
    status: "functional",
    lastChecked: "2026-04-12",
  },
  {
    id: "def-3",
    name: "ΚΑΠΗ Κέντρου",
    address: "Αντ. Λεκατσά 3, Ξάνθη",
    lat: 41.1425,
    lng: 24.8898,
    status: "needs_check",
    lastChecked: "2026-03-01",
  },
  {
    id: "def-4",
    name: "Αθλητικό Κέντρο ΔΑΚ",
    address: "Λ. Δημοκρατίας, Ξάνθη",
    lat: 41.145,
    lng: 24.887,
    status: "functional",
    lastChecked: "2026-04-15",
  },
  {
    id: "def-5",
    name: "LIDL Ξάνθης",
    address: "Λ. Δημοκρατίας 68, Ξάνθη",
    lat: 41.1355,
    lng: 24.8838,
    status: "functional",
    lastChecked: "2026-04-08",
  },
  {
    id: "def-6",
    name: "Εμπορικό Πάρκο",
    address: "Εθν. Αντίστασης, Ξάνθη",
    lat: 41.1372,
    lng: 24.901,
    status: "functional",
    lastChecked: "2026-04-11",
  },
  {
    id: "def-7",
    name: "Σταθμός ΚΤΕΛ",
    address: "Καβάλας 2, Ξάνθη",
    lat: 41.144,
    lng: 24.8855,
    status: "needs_check",
    lastChecked: "2026-02-20",
  },
];

// ─── EV Charging ────────────────────────────────────────────────────────────

export interface EvStation {
  id: string;
  name: string;
  address: string;
  lat: number;
  lng: number;
  totalSlots: number;
  availableSlots: number;
  power: string; // e.g. "22 kW"
}

export const evStations: EvStation[] = [
  {
    id: "ev-1",
    name: "Parking Δημαρχείου",
    address: "Πλ. Δημοκρατίας, Ξάνθη",
    lat: 41.1406,
    lng: 24.8862,
    totalSlots: 4,
    availableSlots: 2,
    power: "22 kW",
  },
  {
    id: "ev-2",
    name: "Πλατεία Δεμερτζή",
    address: "Πλ. Δεμερτζή, Ξάνθη",
    lat: 41.143,
    lng: 24.892,
    totalSlots: 2,
    availableSlots: 0,
    power: "11 kW",
  },
  {
    id: "ev-3",
    name: "Εμπορικό Πάρκο",
    address: "Εθν. Αντίστασης, Ξάνθη",
    lat: 41.137,
    lng: 24.9008,
    totalSlots: 6,
    availableSlots: 3,
    power: "50 kW DC",
  },
  {
    id: "ev-4",
    name: "Νοσοκομείο Ξάνθης",
    address: "Νεάπολη, Ξάνθη",
    lat: 41.1285,
    lng: 24.8875,
    totalSlots: 2,
    availableSlots: 1,
    power: "22 kW",
  },
  {
    id: "ev-5",
    name: "Παλαιά Πόλη",
    address: "Κεκαυμένου 4, Ξάνθη",
    lat: 41.1395,
    lng: 24.896,
    totalSlots: 4,
    availableSlots: 4,
    power: "11 kW",
  },
];

// ─── Waste Bins ─────────────────────────────────────────────────────────────

export type BinType = "general" | "recycling" | "organic";

export interface WasteBin {
  id: string;
  address: string;
  lat: number;
  lng: number;
  type: BinType;
  fillPercent: number; // 0–100
  lastCollected: string; // date string
}

export const wasteBins: WasteBin[] = [
  {
    id: "bin-1",
    address: "Πλ. Ελευθερίας",
    lat: 41.1413,
    lng: 24.889,
    type: "general",
    fillPercent: 45,
    lastCollected: "2026-04-17",
  },
  {
    id: "bin-2",
    address: "Οδός Μητροπόλεως",
    lat: 41.142,
    lng: 24.8875,
    type: "recycling",
    fillPercent: 72,
    lastCollected: "2026-04-16",
  },
  {
    id: "bin-3",
    address: "Αγορά Ξάνθης",
    lat: 41.1408,
    lng: 24.891,
    type: "organic",
    fillPercent: 88,
    lastCollected: "2026-04-15",
  },
  {
    id: "bin-4",
    address: "Λ. Δημοκρατίας 32",
    lat: 41.144,
    lng: 24.8865,
    type: "general",
    fillPercent: 20,
    lastCollected: "2026-04-18",
  },
  {
    id: "bin-5",
    address: "Λ. Δημοκρατίας 68",
    lat: 41.146,
    lng: 24.888,
    type: "general",
    fillPercent: 60,
    lastCollected: "2026-04-17",
  },
  {
    id: "bin-6",
    address: "LIDL — Πάρκινγκ",
    lat: 41.136,
    lng: 24.8845,
    type: "recycling",
    fillPercent: 35,
    lastCollected: "2026-04-18",
  },
  {
    id: "bin-7",
    address: "Νοσοκομείο — είσοδος",
    lat: 41.129,
    lng: 24.888,
    type: "general",
    fillPercent: 55,
    lastCollected: "2026-04-17",
  },
  {
    id: "bin-8",
    address: "Παλαιά Πόλη — Αγορά",
    lat: 41.14,
    lng: 24.8965,
    type: "organic",
    fillPercent: 91,
    lastCollected: "2026-04-14",
  },
  {
    id: "bin-9",
    address: "Σταθμός ΚΤΕΛ",
    lat: 41.1445,
    lng: 24.8852,
    type: "general",
    fillPercent: 78,
    lastCollected: "2026-04-16",
  },
  {
    id: "bin-10",
    address: "Δημοτικό Πάρκο",
    lat: 41.1418,
    lng: 24.8855,
    type: "recycling",
    fillPercent: 42,
    lastCollected: "2026-04-17",
  },
];

// ─── Helpers ─────────────────────────────────────────────────────────────────

export function binFillColor(pct: number): string {
  if (pct < 40) return "#22c55e";   // green
  if (pct < 70) return "#eab308";   // yellow
  if (pct < 85) return "#f97316";   // orange
  return "#ef4444";                  // red
}

export function evAvailabilityColor(station: EvStation): string {
  const ratio = station.availableSlots / station.totalSlots;
  if (station.availableSlots === 0) return "#ef4444";
  if (ratio <= 0.33) return "#f97316";
  return "#22c55e";
}

export const BIN_LABELS: Record<BinType, string> = {
  general: "Γενικά",
  recycling: "Ανακύκλωση",
  organic: "Οργανικά",
};

export const BIN_EMOJI: Record<BinType, string> = {
  general: "🗑️",
  recycling: "♻️",
  organic: "🌿",
};
