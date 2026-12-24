import type { Metadata, Viewport } from "next";
<<<<<<< Updated upstream
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
=======
import { JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
>>>>>>> Stashed changes
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
<<<<<<< Updated upstream
  weight: ["400", "500"],
=======
  weight: ["400", "500", "600"],
>>>>>>> Stashed changes
  display: "swap",
});

export const metadata: Metadata = {
  title: "AI Lycus | Asisten Pribadi Mansesi",
  description:
<<<<<<< Updated upstream
    "Asisten AI pribadi minimalis untuk Mansesi dalam mencari berkas lokal, repositori GitHub, dan informasi web bersitasi.",
=======
    "Asisten AI pribadi untuk Mansesi dalam mencari berkas penting, dokumen indeks lokal, repositori GitHub, dan informasi web bersitasi.",
>>>>>>> Stashed changes
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
<<<<<<< Updated upstream
  viewportFit: "cover",
  themeColor: "#040705",
=======
  themeColor: "#030805",
>>>>>>> Stashed changes
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
<<<<<<< Updated upstream
    <html lang="id" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="font-sans antialiased bg-canvas text-ink selection:bg-lime-accent/25 selection:text-ink">
=======
    <html lang="id" className={`${spaceGrotesk.variable} ${jetbrainsMono.variable}`}>
      <body className="font-sans antialiased lycus-grid-bg text-ink selection:bg-emerald-accent/30 selection:text-ink">
>>>>>>> Stashed changes
        {children}
      </body>
    </html>
  );
}
