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
  title: "Yekola",
  description: "Le magazine qui fait découvrir le Congo comme une aventure.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body
        className={`${baloo.variable} ${grandHotel.variable} ${nunito.variable}`}
      >
        {children}
      </body>
    </html>
  );
}
