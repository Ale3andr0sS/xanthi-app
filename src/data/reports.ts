export interface Report {
  id: string;
  title: string;
  category: string;
  description: string;
  street: string;
  status: "submitted" | "in_progress" | "resolved";
  date: Date;
  photo: string;
  lat: number;
  lng: number;
  timeline: TimelineEntry[];
}

export interface TimelineEntry {
  status: "completed" | "active" | "pending";
  label: string;
  detail?: string;
  date?: Date;
}

export const reportCategories = [
  { id: "lighting", label: "Φωτισμός", icon: "💡" },
  { id: "sidewalks", label: "Πεζοδρόμια", icon: "🚶" },
  { id: "cleaning", label: "Καθαριότητα", icon: "🧹" },
  { id: "traffic", label: "Κυκλοφορία", icon: "🚗" },
  { id: "other", label: "Άλλο", icon: "📋" },
];

export const mockReports: Report[] = [
  {
    id: "RPT-001",
    title: "Σπασμένο πεζοδρόμιο",
    category: "sidewalks",
    description: "Το πεζοδρόμιο στην οδό Βασ. Κωνσταντίνου παρουσιάζει σοβαρή φθορά και αποτελεί κίνδυνο για τους πεζούς, ιδιαίτερα για ΑμεΑ και ηλικιωμένους.",
    street: "Οδός Βασ. Κωνσταντίνου",
    status: "resolved",
    date: new Date(2026, 2, 15),
    photo: "",
    lat: 41.1415,
    lng: 24.886,
    timeline: [
      { status: "completed", label: "Υποβλήθηκε από πολίτη", date: new Date(2026, 2, 15, 10, 30) },
      { status: "completed", label: "Παραλαβή από Δήμο Ξάνθης", date: new Date(2026, 2, 15, 14, 0) },
      { status: "completed", label: "Ανάθεση σε αρμόδιο τμήμα", detail: "Τμήμα Τεχνικών Υπηρεσιών", date: new Date(2026, 2, 16, 9, 0) },
      { status: "completed", label: "Σε εξέλιξη — εργασίες αποκατάστασης", date: new Date(2026, 2, 20, 8, 0) },
      { status: "completed", label: "Ολοκλήρωση", date: new Date(2026, 2, 25, 16, 0) },
    ],
  },
  {
    id: "RPT-002",
    title: "Καμένη λάμπα δρόμου",
    category: "lighting",
    description: "Δεν λειτουργεί ο φωτισμός στην Πλατεία Κεντρική, δημιουργώντας επικίνδυνες συνθήκες τις βραδινές ώρες.",
    street: "Πλατεία Κεντρική",
    status: "in_progress",
    date: new Date(2026, 3, 1),
    photo: "",
    lat: 41.1418,
    lng: 24.8895,
    timeline: [
      { status: "completed", label: "Υποβλήθηκε από πολίτη", date: new Date(2026, 3, 1, 19, 45) },
      { status: "completed", label: "Παραλαβή από Δήμο Ξάνθης", date: new Date(2026, 3, 2, 8, 30) },
      { status: "completed", label: "Ανάθεση σε αρμόδιο τμήμα", detail: "Τμήμα Ηλεκτροφωτισμού", date: new Date(2026, 3, 2, 11, 0) },
      { status: "active", label: "Σε εξέλιξη — προγραμματισμός εργασιών", date: new Date(2026, 3, 5, 9, 0) },
      { status: "pending", label: "Ολοκλήρωση" },
    ],
  },
  {
    id: "RPT-003",
    title: "Σκουπίδια εκτός κάδου",
    category: "cleaning",
    description: "Μεγάλος όγκος σκουπιδιών έχει συσσωρευτεί δίπλα στους κάδους στην οδό 28ης Οκτωβρίου.",
    street: "Οδός 28ης Οκτωβρίου",
    status: "submitted",
    date: new Date(2026, 3, 10),
    photo: "",
    lat: 41.1408,
    lng: 24.8885,
    timeline: [
      { status: "completed", label: "Υποβλήθηκε από πολίτη", date: new Date(2026, 3, 10, 8, 15) },
      { status: "active", label: "Παραλαβή από Δήμο Ξάνθης" },
      { status: "pending", label: "Ανάθεση σε αρμόδιο τμήμα" },
      { status: "pending", label: "Σε εξέλιξη — προγραμματισμός εργασιών" },
      { status: "pending", label: "Ολοκλήρωση" },
    ],
  },
];
