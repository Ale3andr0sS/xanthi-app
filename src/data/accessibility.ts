export interface AccessibilityPoint {
  id: string;
  type: "ramp" | "blind_guide" | "disabled_parking";
  name: string;
  street: string;
  lat: number;
  lng: number;
  status: "functional" | "problematic" | "blocked";
}

export const accessibilityPoints: AccessibilityPoint[] = [
  { id: "ACC-01", type: "ramp", name: "Ράμπα Πλ. Δημοκρατίας", street: "Πλατεία Δημοκρατίας", lat: 41.1420, lng: 24.8872, status: "functional" },
  { id: "ACC-02", type: "ramp", name: "Ράμπα Βασ. Κωνσταντίνου", street: "Οδός Βασ. Κωνσταντίνου", lat: 41.1414, lng: 24.8858, status: "problematic" },
  { id: "ACC-03", type: "ramp", name: "Ράμπα 28ης Οκτωβρίου", street: "Οδός 28ης Οκτωβρίου", lat: 41.1406, lng: 24.8888, status: "functional" },
  { id: "ACC-04", type: "ramp", name: "Ράμπα Κεντρική Πλατεία", street: "Πλατεία Κεντρική", lat: 41.1419, lng: 24.8897, status: "blocked" },
  { id: "ACC-05", type: "ramp", name: "Ράμπα Ελ. Βενιζέλου", street: "Οδός Ελ. Βενιζέλου", lat: 41.1401, lng: 24.8873, status: "functional" },
  { id: "ACC-06", type: "blind_guide", name: "Οδηγός Τυφλών Πλ. Δημοκρατίας", street: "Πλατεία Δημοκρατίας", lat: 41.1421, lng: 24.8878, status: "functional" },
  { id: "ACC-07", type: "blind_guide", name: "Οδηγός Τυφλών Κεντρική", street: "Πλατεία Κεντρική", lat: 41.1416, lng: 24.8893, status: "functional" },
  { id: "ACC-08", type: "blind_guide", name: "Οδηγός Τυφλών Βενιζέλου", street: "Οδός Ελ. Βενιζέλου", lat: 41.1399, lng: 24.8868, status: "problematic" },
  { id: "ACC-09", type: "disabled_parking", name: "Θέση ΑμεΑ Δημοκρατίας", street: "Πλατεία Δημοκρατίας", lat: 41.1423, lng: 24.8869, status: "functional" },
  { id: "ACC-10", type: "disabled_parking", name: "Θέση ΑμεΑ Κεντρική", street: "Πλατεία Κεντρική", lat: 41.1417, lng: 24.8899, status: "functional" },
  { id: "ACC-11", type: "disabled_parking", name: "Θέση ΑμεΑ 28ης Οκτωβρίου", street: "Οδός 28ης Οκτωβρίου", lat: 41.1404, lng: 24.8892, status: "blocked" },
  { id: "ACC-12", type: "ramp", name: "Ράμπα Κονδύλη", street: "Οδός Κονδύλη", lat: 41.1431, lng: 24.8882, status: "functional" },
];
