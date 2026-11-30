import { Baloo_2, Grand_Hotel, Nunito } from "next/font/google";
import "./globals.css";

const baloo = Baloo_2({ subsets: ["latin"], variable: "--font-baloo" });
const grandHotel = Grand_Hotel({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-grand-hotel",
});
const nunito = Nunito({ subsets: ["latin"], variable: "--font-nunito" });

export const metadata = {
  // Chaque page peut définir son titre : "Numéros" -> "Numéros · Yekola"
  title: { default: "Yekola", template: "%s · Yekola" },
  description: "Le magazine qui fait découvrir le Congo comme une aventure.",
};

// Réglages d'affichage mobile (prépare la PWA de la phase 7) :
// viewportFit "cover" permet d'utiliser les zones "safe-area" de l'iPhone.
export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#FAF2E3",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body
        className={`${baloo.variable} ${grandHotel.variable} ${nunito.variable} min-h-dvh antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
