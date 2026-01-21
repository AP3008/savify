import type { Metadata } from "next";
import { Poppins, League_Spartan } from "next/font/google";
import "./globals.css";

/*
 * Poppins Used throughout the application for body text and general UI
 */
const poppins = Poppins({
  subsets: ["latin"],
  variable: "--font-poppins",
  weight: "400"
});

/*
 *  League Spartan used in the logo
 */
const leagueSpartan = League_Spartan({
  subsets: ["latin"],
  variable: "--font-league-spartan",
  weight: ["400", "700"]
});

export const metadata: Metadata = {
  title: "Savify",
  description: "Save smarter, spend better.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${poppins.variable} font-sans antialiased`}
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
