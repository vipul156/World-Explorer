import { Nunito_Sans } from "next/font/google";
import "./globals.css";
import { ThemeProvider} from "../context/ThemeContext";
import { CountryProvider } from "@/context/CountryContext";

const nunitoSans = Nunito_Sans({
  variable: "--font-nunito-sans",
  subsets: ["latin"],
});


export const metadata = {
  title: "World Explorer – Discover Countries, Flags & Facts",
  description: "Explore countries around the world with World Explorer. View national flags, population data, regions, capitals, and neighboring countries — all in a beautiful light or dark theme built with Next.js.",
};

export default function RootLayout({ children }) {
  return (
    <ThemeProvider>
      <CountryProvider>
    <html lang="en">
      <body
        className={`${nunitoSans.variable} antialiased`}
      >
        {children}
      </body>
    </html>
    </CountryProvider>
    </ThemeProvider>
  );
}
