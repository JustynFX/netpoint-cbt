import type { Metadata } from "next";
import { Instrument_Serif, Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { BotpressWebchat } from "@/components/BotpressWebchat";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "NetPoint CBT & Cyber Café | JAMB, Printing & Digital Services Near UNIBEN",
  description:
    "Fast, stress-free JAMB/Post-UTME registration, high-speed printing, project binding, and online portal services in Ugbowo, near UNIBEN Main Gate, Benin City.",
  icons: {
    icon: "/netpoint-favicon.png",
    shortcut: "/netpoint-favicon.png",
    apple: "/netpoint-favicon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${plusJakarta.variable} ${instrumentSerif.variable} ${inter.variable} ${jetBrainsMono.variable}`}>
      <body className="min-h-screen antialiased">
        {children}
        <BotpressWebchat />
      </body>
    </html>
  );
}
