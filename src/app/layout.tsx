import type { Metadata } from "next";
import { Geist, Geist_Mono, Poppins } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const poppins = Poppins({
  weight: ["600"],
  style: ["italic"],
  subsets: ["latin"],
  variable: "--font-poppins-ref",
});

export const metadata: Metadata = {
  title: "Flowacord — Connected Business Technology Platform | ALIGN. ACCELERATE. GROW.",
  description:
    "Don't replace everything. Connect everything. Flowacord brings people, processes, Tally, data, technology, and AI into unified alignment for growing Indian enterprises.",
  keywords: [
    "Flowacord",
    "FlowBiz",
    "FlowHRMS",
    "Tally integration",
    "business automation",
    "Indian enterprise technology",
    "connected business platform",
    "ALIGN ACCELERATE GROW",
  ],
  icons: {
    icon: { url: "/Artboard 2.svg", type: "image/svg+xml" },
  },
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${poppins.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
