import { create } from "zustand";
import { ParkingSpot, parkingSpots } from "@/data/parking";
import { Report, mockReports } from "@/data/reports";
import { EmergencyType } from "@/data/emergency";

interface AppState {
  // Auth
  isLoggedIn: boolean;
  showSplash: boolean;
  login: () => void;
  hideSplash: () => void;

  // Navigation
  activeTab: "parking" | "reports" | "accessibility" | "profile" | "emergency" | "construction";
  setActiveTab: (tab: AppState["activeTab"]) => void;

  // Parking
  spots: ParkingSpot[];
  activeBooking: string | null;
  bookingTimer: number;
  bookSpot: (spotId: string) => void;
  cancelBooking: () => void;
  arriveAtSpot: () => void;
  tickTimer: () => void;
  expireBooking: () => void;

  // Reports
  reports: Report[];
  addReport: (report: Report) => void;
  selectedReport: string | null;
  setSelectedReport: (id: string | null) => void;
  showNewReportForm: boolean;
  setShowNewReportForm: (show: boolean) => void;

  // Sub-tabs
  mobilityView: "parking" | "transit";
  setMobilityView: (view: AppState["mobilityView"]) => void;
  reportsView: "reports" | "events";
  setReportsView: (view: AppState["reportsView"]) => void;

  // Dark mode
  darkMode: boolean;
  toggleDarkMode: () => void;

  // Emergency / Panic
  panicActive: boolean;
  emergencyType: EmergencyType | null;
  triggerPanic: (type: EmergencyType) => void;
  dismissPanic: () => void;
}

export const useStore = create<AppState>((set, get) => ({
  // Auth
  isLoggedIn: false,
  showSplash: true,
  login: () => set({ isLoggedIn: true }),
  hideSplash: () => set({ showSplash: false }),

  // Navigation
  activeTab: "parking",
  setActiveTab: (tab) => set({ activeTab: tab, selectedReport: null, showNewReportForm: false }),

  // Parking
  spots: parkingSpots.map((s) => ({ ...s })),
  activeBooking: null,
  bookingTimer: 600, // 10 minutes in seconds
  bookSpot: (spotId) => {
    set((state) => ({
      spots: state.spots.map((s) =>
        s.id === spotId ? { ...s, status: "reserved" as const } : s
      ),
      activeBooking: spotId,
      bookingTimer: 600,
    }));
  },
  cancelBooking: () => {
    const { activeBooking } = get();
    if (!activeBooking) return;
    set((state) => ({
      spots: state.spots.map((s) =>
        s.id === activeBooking ? { ...s, status: "available" as const } : s
      ),
      activeBooking: null,
      bookingTimer: 600,
    }));
  },
  arriveAtSpot: () => {
    const { activeBooking } = get();
    if (!activeBooking) return;
    set((state) => ({
      spots: state.spots.map((s) =>
        s.id === activeBooking ? { ...s, status: "occupied" as const } : s
      ),
      activeBooking: null,
      bookingTimer: 600,
    }));
  },
  tickTimer: () => {
    const { bookingTimer } = get();
    if (bookingTimer > 0) {
      set({ bookingTimer: bookingTimer - 1 });
    }
  },
  expireBooking: () => {
    const { activeBooking } = get();
    if (!activeBooking) return;
    set((state) => ({
      spots: state.spots.map((s) =>
        s.id === activeBooking ? { ...s, status: "available" as const } : s
      ),
      activeBooking: null,
      bookingTimer: 600,
    }));
  },

  // Reports
  reports: mockReports.map((r) => ({ ...r })),
  addReport: (report) =>
    set((state) => ({ reports: [report, ...state.reports] })),
  selectedReport: null,
  setSelectedReport: (id) => set({ selectedReport: id }),
  showNewReportForm: false,
  setShowNewReportForm: (show) => set({ showNewReportForm: show }),

  // Sub-tabs
  mobilityView: "parking",
  setMobilityView: (view) => set({ mobilityView: view }),
  reportsView: "reports",
  setReportsView: (view) => set({ reportsView: view }),

  // Dark mode
  darkMode: false,
  toggleDarkMode: () =>
    set((state) => {
      const newDark = !state.darkMode;
      if (typeof document !== "undefined") {
        document.documentElement.classList.toggle("dark", newDark);
      }
      return { darkMode: newDark };
    }),

  // Emergency / Panic
  panicActive: false,
  emergencyType: null,
  triggerPanic: (type) => set({ panicActive: true, emergencyType: type }),
  dismissPanic: () => set({ panicActive: false, emergencyType: null }),
}));
