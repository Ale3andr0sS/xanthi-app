"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Logo } from "./Logo";
import { useStore } from "@/store/useStore";
import { useEffect } from "react";

export function SplashScreen() {
  const showSplash = useStore((s) => s.showSplash);
  const hideSplash = useStore((s) => s.hideSplash);

  useEffect(() => {
    const timer = setTimeout(() => {
      hideSplash();
    }, 2500);
    return () => clearTimeout(timer);
  }, [hideSplash]);

  return (
    <AnimatePresence>
      {showSplash && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center"
          style={{
            background: "linear-gradient(135deg, #1e3a8a 0%, #1e2756 50%, #0f172a 100%)",
          }}
        >
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", duration: 0.8, delay: 0.2 }}
          >
            <Logo size={120} />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="mt-6 text-2xl font-bold text-white"
          >
            City of Xanthi
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.5 }}
            className="mt-2 text-cyan-300 text-sm font-medium"
          >
            Η Ξάνθη στα χέρια σας
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5, duration: 0.5 }}
            className="mt-10"
          >
            <div className="w-8 h-8 border-2 border-cyan-400 border-t-transparent rounded-full animate-spin" />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
