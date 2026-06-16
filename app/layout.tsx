import type { Metadata } from "next";
import { Playfair_Display, Lato } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const lato = Lato({
  variable: "--font-lato",
  subsets: ["latin"],
  weight: ["300", "400", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "TimeTravel Agency — Explorez l'Histoire",
  description:
    "L'agence de voyage temporel de luxe. Paris 1889, Crétacé -65M ans, Florence 1504. Vivez les moments les plus fascinants de l'humanité.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${playfair.variable} ${lato.variable}`}>
      <body
        className="min-h-screen overflow-x-hidden"
        style={{ fontFamily: "var(--font-lato), 'Lato', Arial, sans-serif" }}
      >
        {children}
      </body>
    </html>
  );
}
