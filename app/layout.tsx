import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://flowchain.example.com"),
  title: "FlowChain — Supply Chain Visibility, Simplified",
  description:
    "FlowChain gives logistics and operations teams real-time visibility across every shipment, warehouse, and carrier — from first mile to last mile.",
  keywords: [
    "supply chain software",
    "logistics platform",
    "shipment tracking",
    "inventory visibility",
  ],
  openGraph: {
    title: "FlowChain — Supply Chain Visibility, Simplified",
    description:
      "Real-time visibility across every shipment, warehouse, and carrier.",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}
