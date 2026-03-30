import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { smoochSans } from "./fonts";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "My Portfolio",
  description: "Portfolio of Oussama Benouddane",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={smoochSans.variable}>
        {children}
      </body>
    </html>
  );
}
