export interface CityEvent {
  id: string;
  title: string;
  description: string;
  date: Date;
  endDate?: Date;
  location: string;
  category: "culture" | "sports" | "music" | "festival" | "community";
  interested: number;
  emoji: string;
}

export const cityEvents: CityEvent[] = [
  {
    id: "evt-1",
    title: "Καρναβάλι Ξάνθης 2026",
    description: "Η μεγαλύτερη αποκριάτικη γιορτή της Θράκης με παρέλαση αρμάτων, μουσική και χορό στους δρόμους της πόλης.",
    date: new Date(2026, 1, 28),
    endDate: new Date(2026, 2, 2),
    location: "Κέντρο πόλης",
    category: "festival",
    interested: 2847,
    emoji: "🎭",
  },
  {
    id: "evt-2",
    title: "Γιορτές Παλιάς Πόλης",
    description: "Πολιτιστικές εκδηλώσεις στα γραφικά σοκάκια της Παλιάς Πόλης με παραδοσιακή μουσική, τοπική γαστρονομία και εκθέσεις τέχνης.",
    date: new Date(2026, 8, 5),
    endDate: new Date(2026, 8, 10),
    location: "Παλιά Πόλη Ξάνθης",
    category: "culture",
    interested: 1523,
    emoji: "🏛️",
  },
  {
    id: "evt-3",
    title: "Συναυλία στην Πλατεία",
    description: "Δωρεάν συναυλία με τοπικά μουσικά σχήματα στην κεντρική πλατεία. Φέρτε τους φίλους σας!",
    date: new Date(2026, 4, 15),
    location: "Πλατεία Δημοκρατίας",
    category: "music",
    interested: 892,
    emoji: "🎵",
  },
  {
    id: "evt-4",
    title: "Δημοτικός Αγώνας Δρόμου 10km",
    description: "Ετήσιος αγώνας δρόμου 10χλμ μέσα από τα ιστορικά σημεία της Ξάνθης. Συμμετοχή ανοιχτή σε όλους.",
    date: new Date(2026, 5, 8),
    location: "Εκκίνηση: Πλ. Κεντρική",
    category: "sports",
    interested: 634,
    emoji: "🏃",
  },
  {
    id: "evt-5",
    title: "Εθελοντικός Καθαρισμός Ποταμού",
    description: "Δράση εθελοντικού καθαρισμού του ποταμού Κόσυνθου. Ο Δήμος παρέχει γάντια και σακούλες.",
    date: new Date(2026, 4, 22),
    location: "Ποταμός Κόσυνθος",
    category: "community",
    interested: 312,
    emoji: "🌿",
  },
];

export const eventCategories = [
  { id: "all", label: "Όλες", emoji: "📅" },
  { id: "festival", label: "Γιορτές", emoji: "🎭" },
  { id: "culture", label: "Πολιτισμός", emoji: "🏛️" },
  { id: "music", label: "Μουσική", emoji: "🎵" },
  { id: "sports", label: "Αθλητισμός", emoji: "🏃" },
  { id: "community", label: "Κοινότητα", emoji: "🌿" },
];
