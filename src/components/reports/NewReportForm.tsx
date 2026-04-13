"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useStore } from "@/store/useStore";
import { reportCategories, Report, TimelineEntry } from "@/data/reports";
import { ArrowLeft, ArrowRight, MapPin, Upload, CheckCircle2, Camera } from "lucide-react";
import { toast } from "sonner";

const steps = ["Κατηγορία", "Φωτογραφία", "Περιγραφή", "Τοποθεσία", "Υποβολή"];

export function NewReportForm() {
  const setShowNewReportForm = useStore((s) => s.setShowNewReportForm);
  const addReport = useStore((s) => s.addReport);
  const [step, setStep] = useState(0);
  const [category, setCategory] = useState("");
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [description, setDescription] = useState("");
  const [location, setLocation] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (ev) => setPhotoPreview(ev.target?.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleLocationSet = () => {
    setLocation("Ξάνθη, Κέντρο (41.1413, 24.8880)");
    toast.success("Η τοποθεσία εντοπίστηκε");
  };

  const handleSubmit = async () => {
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 1500));

    const timeline: TimelineEntry[] = [
      { status: "completed", label: "Υποβλήθηκε από πολίτη", date: new Date() },
      { status: "active", label: "Παραλαβή από Δήμο Ξάνθης" },
      { status: "pending", label: "Ανάθεση σε αρμόδιο τμήμα" },
      { status: "pending", label: "Σε εξέλιξη — προγραμματισμός εργασιών" },
      { status: "pending", label: "Ολοκλήρωση" },
    ];

    const newReport: Report = {
      id: `RPT-${String(Date.now()).slice(-4)}`,
      title: description.slice(0, 40) || "Νέα αναφορά",
      category: category || "other",
      description,
      street: location || "Ξάνθη, Κέντρο",
      status: "submitted",
      date: new Date(),
      photo: photoPreview || "",
      lat: 41.1413 + (Math.random() - 0.5) * 0.005,
      lng: 24.888 + (Math.random() - 0.5) * 0.005,
      timeline,
    };

    addReport(newReport);
    setSubmitting(false);
    setShowNewReportForm(false);
    toast.success("Η αναφορά υποβλήθηκε!", {
      description: `Κωδικός: ${newReport.id}`,
      icon: <CheckCircle2 className="w-5 h-5 text-green-500" />,
    });
  };

  const canProceed = () => {
    switch (step) {
      case 0: return !!category;
      case 1: return true; // photo optional
      case 2: return description.length > 3;
      case 3: return true;
      default: return true;
    }
  };

  return (
    <motion.div
      initial={{ y: "100%" }}
      animate={{ y: 0 }}
      exit={{ y: "100%" }}
      transition={{ type: "spring", damping: 25 }}
      className="h-full flex flex-col bg-card"
    >
      {/* Header */}
      <div className="px-4 pt-3 pb-2 flex items-center gap-3">
        <button
          onClick={() => setShowNewReportForm(false)}
          className="w-8 h-8 rounded-full bg-muted flex items-center justify-center"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <h2 className="font-semibold text-sm">Νέα Αναφορά</h2>
      </div>

      {/* Progress */}
      <div className="px-4 mb-4">
        <div className="flex gap-1">
          {steps.map((_, i) => (
            <div
              key={i}
              className={`h-1 flex-1 rounded-full transition-colors ${
                i <= step ? "bg-primary" : "bg-muted"
              }`}
            />
          ))}
        </div>
        <p className="text-[10px] text-muted-foreground mt-1.5">
          Βήμα {step + 1}/{steps.length}: {steps[step]}
        </p>
      </div>

      {/* Step content */}
      <div className="flex-1 overflow-y-auto px-4 pb-4">
        <AnimatePresence mode="wait">
          {step === 0 && (
            <motion.div key="step0" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
              <h3 className="font-semibold mb-3">Επιλέξτε κατηγορία</h3>
              <div className="flex flex-wrap gap-2">
                {reportCategories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setCategory(cat.id)}
                    className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-all border ${
                      category === cat.id
                        ? "bg-primary text-white border-primary shadow-lg shadow-primary/25"
                        : "bg-card border-border hover:border-primary/30"
                    }`}
                  >
                    <span className="mr-1.5">{cat.icon}</span>
                    {cat.label}
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {step === 1 && (
            <motion.div key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
              <h3 className="font-semibold mb-3">Προσθέστε φωτογραφία</h3>
              <input
                ref={fileRef}
                type="file"
                accept="image/*"
                onChange={handlePhotoChange}
                className="hidden"
              />
              {photoPreview ? (
                <div className="relative">
                  <img src={photoPreview} alt="Preview" className="w-full h-48 object-cover rounded-2xl" />
                  <button
                    onClick={() => { setPhotoPreview(null); if (fileRef.current) fileRef.current.value = ""; }}
                    className="absolute top-2 right-2 w-8 h-8 bg-black/50 rounded-full flex items-center justify-center text-white text-xs"
                  >
                    ✕
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => fileRef.current?.click()}
                  className="w-full h-48 border-2 border-dashed border-border rounded-2xl flex flex-col items-center justify-center gap-2
                             hover:border-primary/30 hover:bg-muted/50 transition-colors"
                >
                  <Camera className="w-8 h-8 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">Πατήστε για upload</span>
                  <span className="text-[10px] text-muted-foreground">(Προαιρετικό)</span>
                </button>
              )}
            </motion.div>
          )}

          {step === 2 && (
            <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
              <h3 className="font-semibold mb-3">Περιγράψτε το πρόβλημα</h3>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Περιγράψτε αναλυτικά το πρόβλημα..."
                className="w-full h-40 p-3 bg-muted rounded-2xl border border-border text-sm resize-none
                           focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/30 transition-all"
                autoFocus
              />
              <p className="text-[10px] text-muted-foreground mt-1">{description.length} χαρακτήρες</p>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div key="step3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
              <h3 className="font-semibold mb-3">Τοποθεσία</h3>
              {location ? (
                <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-2xl border border-green-200 dark:border-green-800">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-green-500" />
                    <div>
                      <p className="text-sm font-medium">Τοποθεσία εντοπίστηκε</p>
                      <p className="text-xs text-muted-foreground">{location}</p>
                    </div>
                  </div>
                </div>
              ) : (
                <button
                  onClick={handleLocationSet}
                  className="w-full py-4 bg-muted hover:bg-muted/80 rounded-2xl border border-border
                             flex flex-col items-center gap-2 transition-colors"
                >
                  <MapPin className="w-6 h-6 text-primary" />
                  <span className="text-sm font-medium">Χρήση τρέχουσας τοποθεσίας</span>
                  <span className="text-[10px] text-muted-foreground">GPS / Προσομοίωση</span>
                </button>
              )}
            </motion.div>
          )}

          {step === 4 && (
            <motion.div key="step4" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}>
              <div className="text-center py-8">
                {submitting ? (
                  <div>
                    <div className="w-12 h-12 border-3 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
                    <p className="text-sm font-medium">Υποβολή αναφοράς...</p>
                  </div>
                ) : (
                  <div>
                    <h3 className="font-semibold mb-2">Έτοιμο για υποβολή!</h3>
                    <p className="text-sm text-muted-foreground mb-6">Ελέγξτε τα στοιχεία σας και πατήστε υποβολή.</p>

                    <div className="text-left p-4 bg-muted rounded-2xl mb-4 space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Κατηγορία</span>
                        <span className="font-medium">{reportCategories.find(c => c.id === category)?.label || "—"}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Φωτογραφία</span>
                        <span className="font-medium">{photoPreview ? "Ναι" : "Όχι"}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Τοποθεσία</span>
                        <span className="font-medium">{location || "Αυτόματη"}</span>
                      </div>
                    </div>

                    <button
                      onClick={handleSubmit}
                      className="w-full py-3 bg-primary text-white font-semibold rounded-xl
                                 hover:bg-primary/90 transition-all active:scale-[0.98] shadow-lg shadow-primary/25"
                    >
                      <Upload className="w-4 h-4 inline mr-2" />
                      Υποβολή Αναφοράς
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Navigation buttons */}
      {step < 4 && (
        <div className="px-4 pb-4 flex gap-2">
          {step > 0 && (
            <button
              onClick={() => setStep(step - 1)}
              className="flex-1 py-3 bg-muted rounded-xl text-sm font-medium transition-colors
                         flex items-center justify-center gap-1"
            >
              <ArrowLeft className="w-4 h-4" />
              Πίσω
            </button>
          )}
          <button
            onClick={() => setStep(step + 1)}
            disabled={!canProceed()}
            className={`flex-1 py-3 rounded-xl text-sm font-medium transition-all flex items-center justify-center gap-1
                       ${canProceed()
                         ? "bg-primary text-white hover:bg-primary/90 active:scale-[0.98]"
                         : "bg-muted text-muted-foreground cursor-not-allowed"}`}
          >
            Επόμενο
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </motion.div>
  );
}
