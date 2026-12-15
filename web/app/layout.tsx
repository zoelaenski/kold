import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import ScrollReveal from "@/components/ScrollReveal";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const sg = Space_Grotesk({ subsets: ["latin"], variable: "--font-sg" });

export const metadata: Metadata = {
  title: "Kold - bounties that stay kold until the work is done",
  description: "Trustless bounty escrow on Gno.land. Lock the reward, get the work, release the payment.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable + " " + sg.variable}>
      <body suppressHydrationWarning><ScrollReveal />{children}</body>
    </html>
  );
}
