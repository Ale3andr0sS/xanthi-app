export interface ParkingSpot {
  id: string;
  name: string;
  street: string;
  lat: number;
  lng: number;
  status: "available" | "reserved" | "occupied";
  distance: string;
}

export const parkingSpots: ParkingSpot[] = [
  { id: "A-01", name: "Θέση Α-01", street: "Πλατεία Δημοκρατίας", lat: 41.1420, lng: 24.8870, status: "available", distance: "120μ" },
  { id: "A-02", name: "Θέση Α-02", street: "Πλατεία Δημοκρατίας", lat: 41.1422, lng: 24.8875, status: "available", distance: "135μ" },
  { id: "A-03", name: "Θέση Α-03", street: "Οδός Βασ. Κωνσταντίνου", lat: 41.1415, lng: 24.8860, status: "occupied", distance: "200μ" },
  { id: "B-04", name: "Θέση Β-04", street: "Οδός 28ης Οκτωβρίου", lat: 41.1408, lng: 24.8885, status: "available", distance: "180μ" },
  { id: "B-05", name: "Θέση Β-05", street: "Οδός 28ης Οκτωβρίου", lat: 41.1405, lng: 24.8890, status: "occupied", distance: "220μ" },
  { id: "B-06", name: "Θέση Β-06", street: "Οδός Μιχαήλ Καραολή", lat: 41.1410, lng: 24.8900, status: "available", distance: "310μ" },
  { id: "C-07", name: "Θέση C-07", street: "Πλατεία Κεντρική", lat: 41.1418, lng: 24.8895, status: "available", distance: "250μ" },
  { id: "C-08", name: "Θέση C-08", street: "Πλατεία Κεντρική", lat: 41.1425, lng: 24.8892, status: "occupied", distance: "280μ" },
  { id: "D-09", name: "Θέση D-09", street: "Οδός Ελ. Βενιζέλου", lat: 41.1400, lng: 24.8870, status: "available", distance: "350μ" },
  { id: "D-10", name: "Θέση D-10", street: "Οδός Ελ. Βενιζέλου", lat: 41.1398, lng: 24.8865, status: "available", distance: "380μ" },
  { id: "E-11", name: "Θέση E-11", street: "Οδός Κονδύλη", lat: 41.1430, lng: 24.8880, status: "available", distance: "400μ" },
  { id: "E-12", name: "Θέση E-12", street: "Οδός Κονδύλη", lat: 41.1432, lng: 24.8885, status: "occupied", distance: "420μ" },
  { id: "F-13", name: "Θέση F-13", street: "Οδός Πλάτωνος", lat: 41.1412, lng: 24.8850, status: "available", distance: "450μ" },
  { id: "F-14", name: "Θέση F-14", street: "Οδός Σωκράτους", lat: 41.1407, lng: 24.8845, status: "available", distance: "500μ" },
  { id: "G-15", name: "Θέση G-15", street: "Οδός Αριστοτέλους", lat: 41.1435, lng: 24.8865, status: "available", distance: "520μ" },
];
