"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useStore } from "@/store/useStore";
import { Plus, MapPin, Calendar, ChevronRight, ClipboardList } from "lucide-react";
import { formatDate } from "@/lib/utils";

const statusConfig = {
  submitted: { label: "Υποβλήθηκε", color: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400", dot: "bg-blue-500" },
  in_progress: { label: "Σε εξέλιξη", color: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400", dot: "bg-yellow-500" },
  resolved: { label: "Επιλύθηκε", color: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400", dot: "bg-green-500" },
};

const categoryEmoji: Record<string, string> = {
  lighting: "💡",
  sidewalks: "🚶",
  cleaning: "🧹",
  traffic: "🚗",
  other: "📋",
};

export function ReportsList() {
  const reports = useStore((s) => s.reports);
  const setSelectedReport = useStore((s) => s.setSelectedReport);
  const setShowNewReportForm = useStore((s) => s.setShowNewReportForm);

  return (
    <div className="h-full flex flex-col relative">
      {/* Header */}
      <div className="px-4 pt-3 pb-2">
        <h2 className="text-lg font-bold">Οι αναφορές μου</h2>
        <p className="text-xs text-muted-foreground">{reports.length} αναφορές</p>
      </div>

      {/* Reports list */}
      <div className="flex-1 overflow-y-auto px-3 pb-20">
        <AnimatePresence>
          {reports.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center justify-center py-16"
            >
              <div className="w-16 h-16 bg-muted rounded-2xl flex items-center justify-center mb-4">
                <ClipboardList className="w-8 h-8 text-muted-foreground" />
              </div>
              <p className="text-muted-foreground text-sm font-medium">Δεν υπάρχουν αναφορές</p>
              <p className="text-muted-foreground text-xs mt-1">Πατήστε + για να δημιουργήσετε μία</p>
            </motion.div>
          ) : (
            reports.map((report, index) => {
              const status = statusConfig[report.status];
              return (
                <motion.div
                  key={report.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  onClick={() => setSelectedReport(report.id)}
                  className="mb-2 p-3 bg-card rounded-2xl border border-border shadow-sm
                             hover:shadow-md transition-all cursor-pointer active:scale-[0.99]"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-12 h-12 bg-muted rounded-xl flex items-center justify-center text-2xl shrink-0">
                      {categoryEmoji[report.category] || "📋"}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-semibold text-sm truncate">{report.title}</h3>
                        <ChevronRight className="w-4 h-4 text-muted-foreground shrink-0" />
                      </div>
                      <div className="flex items-center gap-2 mt-1">
                        <MapPin className="w-3 h-3 text-muted-foreground" />
                        <span className="text-xs text-muted-foreground truncate">{report.street}</span>
                      </div>
                      <div className="flex items-center justify-between mt-2">
                        <div className="flex items-center gap-1.5">
                          <Calendar className="w-3 h-3 text-muted-foreground" />
                          <span className="text-[10px] text-muted-foreground">{formatDate(report.date)}</span>
                        </div>
                        <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full flex items-center gap-1 ${status.color}`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${status.dot}`} />
                          {status.label}
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })
          )}
        </AnimatePresence>
      </div>

      {/* FAB */}
      <motion.button
        whileTap={{ scale: 0.9 }}
        onClick={() => setShowNewReportForm(true)}
        className="absolute bottom-20 right-4 w-14 h-14 rounded-2xl bg-primary text-white
                   shadow-xl shadow-primary/30 flex items-center justify-center z-30
                   hover:bg-primary/90 transition-colors"
        aria-label="Νέα αναφορά"
      >
        <Plus className="w-6 h-6" />
      </motion.button>
    </div>
  );
}
