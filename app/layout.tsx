import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "WorkIn Afrika",
  description:
    "Faciliter la mobilité professionnelle et le développement des carrières dans l'espace francophone africain.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
