"use client";

import { useEffect } from "react";

export function ScoresPwaRegistration() {
  useEffect(() => {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker
        .register("/scores/sw.js", { scope: "/scores", updateViaCache: "none" })
        .catch(() => {});
    }
  }, []);

  return null;
}
