import type { Metadata, Viewport } from "next";
import "./globals.css";
import Header from "@/components/Header";

export const metadata: Metadata = {
  title: { default: "KOUDEFORCE.CO – DIGITAL Skill's : apprenez les métiers du numérique", template: "%s" },
  description: "La plateforme de formation aux compétences numériques pour les jeunes du Mali et d'Afrique : développement web, marketing digital, design, bureautique et plus.",
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#0e8a43" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body className="font-sans">
        <Header />
        <main className="min-h-[70vh]">{children}</main>
        <footer className="mt-16 border-t border-gray-200 bg-gray-50 py-8 text-center text-sm text-gray-600">
          <p>© {new Date().getFullYear()} KOUDEFORCE.CO · Fait au Mali pour la jeunesse africaine 🇲🇱</p>
        </footer>
      </body>
    </html>
  );
}
