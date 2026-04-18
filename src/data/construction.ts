export type ConstructionType = "construction" | "derelict";
export type ConstructionStatus =
  | "active"
  | "planned"
  | "paused"
  | "dangerous"
  | "fenced"
  | "demolition_pending";

export interface ConstructionSite {
  id: string;
  type: ConstructionType;
  name: string;
  street: string;
  lat: number;
  lng: number;
  status: ConstructionStatus;
  description?: string;
  startDate?: string;
  endDate?: string;
}

export const constructionSites: ConstructionSite[] = [
  // Active construction works
  {
    id: "CON-01",
    type: "construction",
    name: "Ανάπλαση Πλατείας Δημοκρατίας",
    street: "Πλατεία Δημοκρατίας",
    lat: 41.1424,
    lng: 24.8875,
    status: "active",
    description: "Αντικατάσταση πλακόστρωσης & νέος φωτισμός.",
    startDate: "2026-02-10",
    endDate: "2026-06-30",
  },
  {
    id: "CON-02",
    type: "construction",
    name: "Αντικατάσταση δικτύου ύδρευσης",
    street: "Οδός Βασ. Κωνσταντίνου",
    lat: 41.1412,
    lng: 24.8855,
    status: "active",
    description: "Εργασίες ΔΕΥΑΞ — προσωρινή διακοπή κυκλοφορίας.",
    startDate: "2026-03-01",
    endDate: "2026-05-15",
  },
  {
    id: "CON-03",
    type: "construction",
    name: "Ασφαλτόστρωση 28ης Οκτωβρίου",
    street: "Οδός 28ης Οκτωβρίου",
    lat: 41.1403,
    lng: 24.8890,
    status: "planned",
    description: "Προγραμματισμένη έναρξη τον επόμενο μήνα.",
    startDate: "2026-05-05",
    endDate: "2026-07-20",
  },
  {
    id: "CON-04",
    type: "construction",
    name: "Κατασκευή ποδηλατοδρόμου",
    street: "Οδός Ελ. Βενιζέλου",
    lat: 41.1398,
    lng: 24.8870,
    status: "active",
    description: "Νέος ποδηλατόδρομος 1,2 km.",
    startDate: "2026-01-15",
    endDate: "2026-08-30",
  },
  {
    id: "CON-05",
    type: "construction",
    name: "Αναβάθμιση πεζοδρομίων",
    street: "Οδός Κονδύλη",
    lat: 41.1433,
    lng: 24.8880,
    status: "paused",
    description: "Προσωρινή παύση λόγω προμήθειας υλικών.",
    startDate: "2026-03-20",
  },
  {
    id: "CON-06",
    type: "construction",
    name: "Συντήρηση πλατείας Κεντρικής",
    street: "Πλατεία Κεντρική",
    lat: 41.1418,
    lng: 24.8895,
    status: "planned",
    description: "Βαφή παγκακίων & καθαρισμός σιντριβανιού.",
    startDate: "2026-06-01",
    endDate: "2026-06-30",
  },

  // Derelict / dangerous buildings
  {
    id: "DER-01",
    type: "derelict",
    name: "Παλαιό κτίριο καπναποθήκης",
    street: "Οδός Καπνεργατών",
    lat: 41.1395,
    lng: 24.8845,
    status: "dangerous",
    description: "Ετοιμόρροπο — κίνδυνος κατάρρευσης στέγης.",
  },
  {
    id: "DER-02",
    type: "derelict",
    name: "Εγκαταλελειμμένη διώροφη οικία",
    street: "Οδός Παλαιολόγου",
    lat: 41.1429,
    lng: 24.8862,
    status: "fenced",
    description: "Περιφραγμένη· αναμένεται κατεδάφιση.",
  },
  {
    id: "DER-03",
    type: "derelict",
    name: "Παλιό υπόστεγο",
    street: "Οδός Στρατού",
    lat: 41.1408,
    lng: 24.8908,
    status: "dangerous",
    description: "Επικίνδυνο — σοβάδες πέφτουν στο πεζοδρόμιο.",
  },
  {
    id: "DER-04",
    type: "derelict",
    name: "Εγκαταλελειμμένο βιοτεχνικό κτίριο",
    street: "Οδός Μ. Αλεξάνδρου",
    lat: 41.1386,
    lng: 24.8858,
    status: "demolition_pending",
    description: "Έγκριση κατεδάφισης σε εξέλιξη.",
  },
  {
    id: "DER-05",
    type: "derelict",
    name: "Παλιά μονοκατοικία",
    street: "Οδός Αντίκα",
    lat: 41.1440,
    lng: 24.8890,
    status: "fenced",
    description: "Φραγμένη πρόσβαση, δεν χρήζει άμεσης επέμβασης.",
  },
  {
    id: "DER-06",
    type: "derelict",
    name: "Εγκαταλελειμμένο κατάστημα",
    street: "Οδός Χατζησταύρου",
    lat: 41.1411,
    lng: 24.8902,
    status: "dangerous",
    description: "Σπασμένες τζαμαρίες — κίνδυνος τραυματισμού.",
  },
];
