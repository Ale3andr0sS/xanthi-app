export type EmergencyType = "medical" | "fire" | "civil_protection" | "police";

export interface EmergencyCenter {
  id: string;
  name: string;
  address: string;
  lat: number;
  lng: number;
  phone: string;
}

export interface RouteWaypoint {
  lat: number;
  lng: number;
}

export const emergencyCenters: Record<string, EmergencyCenter> = {
  hospital: {
    id: "hospital",
    name: "Γεν. Νοσοκομείο Ξάνθης",
    address: "Νεάπολη, Ξάνθη 671 00",
    lat: 41.1282,
    lng: 24.8873,
    phone: "25410 47000",
  },
  fire: {
    id: "fire",
    name: "Πυροσβεστική Ξάνθης",
    address: "Κ. Τσάρα 22, Ξάνθη",
    lat: 41.1365,
    lng: 24.8948,
    phone: "199",
  },
  police: {
    id: "police",
    name: "Αστυνομία Ξάνθης",
    address: "Νικ. Ζαχαρίου, Ξάνθη",
    lat: 41.1390,
    lng: 24.8820,
    phone: "100",
  },
};

// Mock routes from city center [41.1413, 24.8880] to each emergency center
export const mockRoutes: Record<string, RouteWaypoint[]> = {
  hospital: [
    { lat: 41.1413, lng: 24.8880 },
    { lat: 41.1400, lng: 24.8878 },
    { lat: 41.1385, lng: 24.8876 },
    { lat: 41.1365, lng: 24.8875 },
    { lat: 41.1340, lng: 24.8874 },
    { lat: 41.1320, lng: 24.8873 },
    { lat: 41.1300, lng: 24.8873 },
    { lat: 41.1282, lng: 24.8873 },
  ],
  fire: [
    { lat: 41.1413, lng: 24.8880 },
    { lat: 41.1413, lng: 24.8900 },
    { lat: 41.1400, lng: 24.8920 },
    { lat: 41.1385, lng: 24.8935 },
    { lat: 41.1365, lng: 24.8948 },
  ],
  police: [
    { lat: 41.1413, lng: 24.8880 },
    { lat: 41.1408, lng: 24.8860 },
    { lat: 41.1402, lng: 24.8840 },
    { lat: 41.1395, lng: 24.8825 },
    { lat: 41.1390, lng: 24.8820 },
  ],
};

export const emergencyConfig: Record<
  EmergencyType,
  {
    label: string;
    shortLabel: string;
    description: string;
    instructions: string[];
    centerId: string;
    icon: string;
    color: "red" | "orange" | "yellow" | "blue";
    distanceKm: string;
    estimatedMinutes: string;
  }
> = {
  medical: {
    label: "Ιατρική Έκτακτη Ανάγκη",
    shortLabel: "ΙΑΤΡΙΚΗ",
    description: "Μεταβείτε άμεσα στο Γενικό Νοσοκομείο Ξάνθης",
    instructions: [
      "Ακολουθήστε τη διαδρομή στον χάρτη",
      "Πάρτε μαζί σας την ταυτότητά σας",
      "Καλέστε 166 αν χρειαστεί ασθενοφόρο",
    ],
    centerId: "hospital",
    icon: "🏥",
    color: "red",
    distanceKm: "1.5 χλμ",
    estimatedMinutes: "5 λεπτά",
  },
  fire: {
    label: "Πυρκαγιά",
    shortLabel: "ΠΥΡΚΑΓΙΑ",
    description: "Απομακρυνθείτε και μεταβείτε στο πλησιέστερο σημείο συνάντησης",
    instructions: [
      "Απομακρυνθείτε αμέσως από την περιοχή",
      "Μην χρησιμοποιείτε ανελκυστήρες",
      "Καλύψτε το στόμα και τη μύτη σας",
    ],
    centerId: "fire",
    icon: "🔥",
    color: "orange",
    distanceKm: "0.9 χλμ",
    estimatedMinutes: "3 λεπτά",
  },
  civil_protection: {
    label: "Πολιτική Προστασία",
    shortLabel: "ΠΟΛΙΤ. ΠΡΟΣΤ.",
    description: "Ακολουθήστε τις οδηγίες της Πολιτικής Προστασίας",
    instructions: [
      "Παραμείνετε σε ασφαλές κτήριο",
      "Κλείστε πόρτες και παράθυρα",
      "Ακολουθήστε τη διαδρομή εκκένωσης",
    ],
    centerId: "hospital",
    icon: "⚠️",
    color: "yellow",
    distanceKm: "1.5 χλμ",
    estimatedMinutes: "5 λεπτά",
  },
  police: {
    label: "Αστυνομία",
    shortLabel: "ΑΣΤΥΝΟΜΙΑ",
    description: "Μεταβείτε άμεσα στο Αστυνομικό Τμήμα Ξάνθης",
    instructions: [
      "Παραμείνετε ήρεμοι",
      "Ακολουθήστε τη διαδρομή στον χάρτη",
      "Καλέστε 100 αν κινδυνεύετε",
    ],
    centerId: "police",
    icon: "🚔",
    color: "blue",
    distanceKm: "0.6 χλμ",
    estimatedMinutes: "2 λεπτά",
  },
};
