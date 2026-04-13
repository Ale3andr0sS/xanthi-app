"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Logo } from "./Logo";
import { useStore } from "@/store/useStore";
import { Shield, LogIn } from "lucide-react";

export function LoginScreen() {
  const isLoggedIn = useStore((s) => s.isLoggedIn);
  const showSplash = useStore((s) => s.showSplash);
  const login = useStore((s) => s.login);

  if (showSplash || isLoggedIn) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        className="fixed inset-0 z-[90] flex flex-col items-center justify-center px-6"
        style={{
          background: "linear-gradient(135deg, #1e3a8a 0%, #1e2756 50%, #0f172a 100%)",
        }}
      >
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", duration: 0.6 }}
          className="flex flex-col items-center"
        >
          <Logo size={80} />
          <h1 className="mt-4 text-xl font-bold text-white">City of Xanthi</h1>
          <p className="mt-1 text-cyan-300 text-xs">Πλατφόρμα Δημοτικών Υπηρεσιών</p>
        </motion.div>

        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="mt-10 w-full max-w-sm"
        >
          <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20">
            <div className="flex items-center gap-2 mb-4">
              <Shield className="w-5 h-5 text-cyan-400" />
              <span className="text-white/80 text-sm">Ασφαλής σύνδεση</span>
            </div>

            <h2 className="text-white text-lg font-semibold mb-2">
              Σύνδεση μέσω TaxisNet
            </h2>
            <p className="text-white/60 text-xs mb-6">
              Χρησιμοποιήστε τους κωδικούς TaxisNet για πρόσβαση στις υπηρεσίες του Δήμου Ξάνθης
            </p>

            <button
              onClick={login}
              className="w-full py-3.5 bg-cyan-500 hover:bg-cyan-400 text-white font-semibold rounded-xl
                         transition-all duration-200 active:scale-[0.98] flex items-center justify-center gap-2
                         shadow-lg shadow-cyan-500/25"
            >
              <LogIn className="w-5 h-5" />
              Είσοδος με TaxisNet
            </button>

            <p className="text-white/40 text-[10px] text-center mt-4">
              Ταυτοποίηση μέσω Εθνικής Πύλης gov.gr
            </p>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
