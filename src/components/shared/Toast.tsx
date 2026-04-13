"use client";

import { Toaster } from "sonner";
import { useStore } from "@/store/useStore";

export function ToastProvider() {
  const darkMode = useStore((s) => s.darkMode);
  return (
    <Toaster
      position="top-center"
      theme={darkMode ? "dark" : "light"}
      toastOptions={{
        style: {
          borderRadius: "1rem",
          padding: "12px 16px",
          fontSize: "14px",
        },
      }}
    />
  );
}
