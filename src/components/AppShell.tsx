"use client";

import dynamic from "next/dynamic";
import { useStore } from "@/store/useStore";
import { AnimatePresence, motion } from "framer-motion";
import { DeviceFrame } from "./shared/DeviceFrame";
import { SplashScreen } from "./shared/SplashScreen";
import { LoginScreen } from "./shared/LoginScreen";
import { ToastProvider } from "./shared/Toast";
import { ReportsList } from "./reports/ReportsList";
import { ReportDetail } from "./reports/ReportDetail";
import { NewReportForm } from "./reports/NewReportForm";
import { ProfileView } from "./profile/ProfileView";
import { AccessibilityView } from "./accessibility/AccessibilityView";
import { ConstructionView } from "./construction/ConstructionView";
import { TransitView } from "./transit/TransitView";
import { EventsView } from "./events/EventsView";
import { EmergencyView } from "./emergency/EmergencyView";
import { EmergencyAlert } from "./emergency/EmergencyAlert";
import { Car, Bus, ClipboardList, CalendarDays } from "lucide-react";

const ParkingMap = dynamic(() => import("./parking/ParkingMap"), {
  ssr: false,
  loading: () => (
    <div className="h-full flex items-center justify-center">
      <div className="w-10 h-10 border-2 border-primary border-t-transparent rounded-full animate-spin" />
    </div>
  ),
});

function SubTabToggle({ options, active, onChange }: {
  options: { id: string; label: string; icon: React.ReactNode }[];
  active: string;
  onChange: (id: string) => void;
}) {
  return (
    <div className="flex mx-3 mt-1 mb-1 p-0.5 bg-muted rounded-xl">
      {options.map((opt) => (
        <button
          key={opt.id}
          onClick={() => onChange(opt.id)}
          className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-semibold transition-all ${
            active === opt.id
              ? "bg-card text-primary shadow-sm"
              : "text-muted-foreground"
          }`}
        >
          {opt.icon}
          {opt.label}
        </button>
      ))}
    </div>
  );
}

function AppContent() {
  const activeTab = useStore((s) => s.activeTab);
  const selectedReport = useStore((s) => s.selectedReport);
  const showNewReportForm = useStore((s) => s.showNewReportForm);
  const mobilityView = useStore((s) => s.mobilityView);
  const setMobilityView = useStore((s) => s.setMobilityView);
  const reportsView = useStore((s) => s.reportsView);
  const setReportsView = useStore((s) => s.setReportsView);

  return (
    <AnimatePresence mode="wait">
      {activeTab === "parking" && (
        <motion.div
          key="parking"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          className="h-full flex flex-col"
        >
          <SubTabToggle
            options={[
              { id: "parking", label: "Στάθμευση", icon: <Car className="w-3.5 h-3.5" /> },
              { id: "transit", label: "ΜΜΜ", icon: <Bus className="w-3.5 h-3.5" /> },
            ]}
            active={mobilityView}
            onChange={(id) => setMobilityView(id as "parking" | "transit")}
          />
          <div className="flex-1 min-h-0">
            <AnimatePresence mode="wait">
              {mobilityView === "parking" ? (
                <motion.div key="park" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.15 }} className="h-full">
                  <ParkingMap />
                </motion.div>
              ) : (
                <motion.div key="transit" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.15 }} className="h-full">
                  <TransitView />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      )}

      {activeTab === "reports" && (
        <motion.div
          key="reports"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          className="h-full flex flex-col"
        >
          {!showNewReportForm && !selectedReport && (
            <SubTabToggle
              options={[
                { id: "reports", label: "Αναφορές", icon: <ClipboardList className="w-3.5 h-3.5" /> },
                { id: "events", label: "Εκδηλώσεις", icon: <CalendarDays className="w-3.5 h-3.5" /> },
              ]}
              active={reportsView}
              onChange={(id) => setReportsView(id as "reports" | "events")}
            />
          )}
          <div className="flex-1 min-h-0">
            <AnimatePresence mode="wait">
              {reportsView === "events" && !showNewReportForm && !selectedReport ? (
                <motion.div key="events" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.15 }} className="h-full">
                  <EventsView />
                </motion.div>
              ) : showNewReportForm ? (
                <NewReportForm key="new" />
              ) : selectedReport ? (
                <ReportDetail key="detail" />
              ) : (
                <motion.div key="list" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.15 }} className="h-full">
                  <ReportsList />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      )}

      {activeTab === "construction" && (
        <motion.div
          key="construction"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          className="h-full"
        >
          <ConstructionView />
        </motion.div>
      )}

      {activeTab === "accessibility" && (
        <motion.div
          key="accessibility"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          className="h-full"
        >
          <AccessibilityView />
        </motion.div>
      )}

      {activeTab === "profile" && (
        <motion.div
          key="profile"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          className="h-full"
        >
          <ProfileView />
        </motion.div>
      )}

      {activeTab === "emergency" && (
        <motion.div
          key="emergency"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          className="h-full"
        >
          <EmergencyView />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function AppShell() {
  const isLoggedIn = useStore((s) => s.isLoggedIn);
  const showSplash = useStore((s) => s.showSplash);

  return (
    <>
      <ToastProvider />
      <EmergencyAlert />
      <SplashScreen />
      <LoginScreen />
      {isLoggedIn && !showSplash && (
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
          className="h-screen"
        >
          <DeviceFrame>
            <AppContent />
          </DeviceFrame>
        </motion.div>
      )}
    </>
  );
}
