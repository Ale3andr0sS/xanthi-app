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

const ParkingMap = dynamic(() => import("./parking/ParkingMap"), {
  ssr: false,
  loading: () => (
    <div className="h-full flex items-center justify-center">
      <div className="w-10 h-10 border-2 border-primary border-t-transparent rounded-full animate-spin" />
    </div>
  ),
});

function AppContent() {
  const activeTab = useStore((s) => s.activeTab);
  const selectedReport = useStore((s) => s.selectedReport);
  const showNewReportForm = useStore((s) => s.showNewReportForm);

  return (
    <AnimatePresence mode="wait">
      {activeTab === "parking" && (
        <motion.div
          key="parking"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          className="h-full"
        >
          <ParkingMap />
        </motion.div>
      )}

      {activeTab === "reports" && (
        <motion.div
          key="reports"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          className="h-full"
        >
          <AnimatePresence mode="wait">
            {showNewReportForm ? (
              <NewReportForm key="new" />
            ) : selectedReport ? (
              <ReportDetail key="detail" />
            ) : (
              <ReportsList key="list" />
            )}
          </AnimatePresence>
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
    </AnimatePresence>
  );
}

export function AppShell() {
  const isLoggedIn = useStore((s) => s.isLoggedIn);
  const showSplash = useStore((s) => s.showSplash);

  return (
    <>
      <ToastProvider />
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
