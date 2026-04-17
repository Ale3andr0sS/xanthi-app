export interface BusStop {
  id: string;
  name: string;
  lat: number;
  lng: number;
}

export interface BusRoute {
  id: string;
  number: string;
  name: string;
  color: string;
  stops: BusStop[];
  frequency: string;
  firstDeparture: string;
  lastDeparture: string;
  status: "operational" | "delayed" | "cancelled";
}

export const busRoutes: BusRoute[] = [
  {
    id: "route-1",
    number: "1",
    name: "Κέντρο — Χρύσα",
    color: "#ef4444", // red
    frequency: "Κάθε 15 λεπτά",
    firstDeparture: "06:00",
    lastDeparture: "22:30",
    status: "operational",
    stops: [
      { id: "1-1", name: "Πλ. Δημοκρατίας", lat: 41.1420, lng: 24.8870 },
      { id: "1-2", name: "Βασ. Κωνσταντίνου", lat: 41.1415, lng: 24.8858 },
      { id: "1-3", name: "Δημοκρίτειο Παν/μιο", lat: 41.1405, lng: 24.8840 },
      { id: "1-4", name: "Κιμμέρια", lat: 41.1390, lng: 24.8815 },
      { id: "1-5", name: "Χρύσα", lat: 41.1375, lng: 24.8790 },
    ],
  },
  {
    id: "route-2",
    number: "2",
    name: "Κέντρο — Εύμοιρο",
    color: "#3b82f6", // blue
    frequency: "Κάθε 20 λεπτά",
    firstDeparture: "06:30",
    lastDeparture: "22:00",
    status: "operational",
    stops: [
      { id: "2-1", name: "Πλ. Κεντρική", lat: 41.1418, lng: 24.8895 },
      { id: "2-2", name: "28ης Οκτωβρίου", lat: 41.1408, lng: 24.8905 },
      { id: "2-3", name: "Νοσοκομείο", lat: 41.1395, lng: 24.8925 },
      { id: "2-4", name: "Εύμοιρο", lat: 41.1380, lng: 24.8950 },
    ],
  },
  {
    id: "route-3",
    number: "3",
    name: "Κέντρο — Σταθμός ΚΤΕΛ",
    color: "#22c55e", // green
    frequency: "Κάθε 25 λεπτά",
    firstDeparture: "07:00",
    lastDeparture: "21:00",
    status: "delayed",
    stops: [
      { id: "3-1", name: "Πλ. Δημοκρατίας", lat: 41.1420, lng: 24.8870 },
      { id: "3-2", name: "Ελ. Βενιζέλου", lat: 41.1400, lng: 24.8870 },
      { id: "3-3", name: "Κονδύλη", lat: 41.1430, lng: 24.8880 },
      { id: "3-4", name: "Σταθμός ΚΤΕΛ", lat: 41.1445, lng: 24.8895 },
    ],
  },
];

// Generate next arrival times
export function getNextArrivals(route: BusRoute): string[] {
  const now = new Date();
  const mins = now.getMinutes();
  const freq = parseInt(route.frequency.match(/\d+/)?.[0] || "15");
  const next1 = freq - (mins % freq);
  const next2 = next1 + freq;
  return [`${next1} λεπτά`, `${next2} λεπτά`];
}
