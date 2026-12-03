import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { BotpressWebchat } from "@/components/BotpressWebchat";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "NetPoint CBT & Cyber Café | JAMB, Printing & Digital Services Near UNIBEN",
  description:
    "Fast, stress-free JAMB/Post-UTME registration, high-speed printing, project binding, and online portal services in Ugbowo, near UNIBEN Main Gate, Benin City.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${plusJakarta.variable} ${inter.variable} ${jetBrainsMono.variable}`}>
      <body className="min-h-screen antialiased">
        {children}
        <BotpressWebchat />
      </body>
    </html>
  );
}
