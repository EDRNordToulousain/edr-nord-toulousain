import type { Metadata, Viewport } from "next";
import { ScoresPwaRegistration } from "./pwa-registration";

export const metadata: Metadata = {
  title: "Compteur de scores",
  description: "Le compteur d’essais de l’EDR Nord Toulousain pour les catégories U6 à U14.",
  alternates: { canonical: "/scores" },
  manifest: "/scores/manifest.webmanifest",
  icons: { apple: "/benevoles/icon-192.png" },
};

export const viewport: Viewport = {
  themeColor: "#0B1F3A",
};

export default function ScoresLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ScoresPwaRegistration />
      {children}
    </>
  );
}
