"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { ArrowDownRight, ArrowUpRight, MapPin, MessageCircle } from "lucide-react";

interface FooterProps {
  onOpenEnquiry: () => void;
}

function getLiveHours() {
  const now = new Date();
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Africa/Lagos",
    weekday: "long",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(now);
  const weekday = parts.find((part) => part.type === "weekday")?.value ?? "";
  const hour = Number(parts.find((part) => part.type === "hour")?.value ?? 0);
  const minute = Number(parts.find((part) => part.type === "minute")?.value ?? 0);
  const minuteOfDay = hour * 60 + minute;
  const isOpen = weekday !== "Sunday" && minuteOfDay >= 450 && minuteOfDay < 1200;
  const currentTime = new Intl.DateTimeFormat("en-NG", {
    timeZone: "Africa/Lagos",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).format(now);

  return { isOpen, currentTime, weekday };
}

const whatsappHref = `https://wa.me/2349039313541?text=${encodeURIComponent(
  "Hello NetPoint CBT, I would like to ask about quick printing or book a station."
)}`;

export function Footer({ onOpenEnquiry }: FooterProps) {
  const [hours, setHours] = useState({ isOpen: false, currentTime: "", weekday: "" });

  useEffect(() => {
    const update = () => setHours(getLiveHours());
    update();
    const timer = window.setInterval(update, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <footer className="site-footer bg-[#111111] pb-24 pt-16 text-[#F7F5F0] sm:pb-16 sm:pt-24">
      <div className="mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-14">
        <div className="flex flex-col items-start gap-8 border-b border-white/15 pb-12 sm:pb-16 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-5xl">
            <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-white/45 sm:text-[10px]">
              NetPoint CBT · Ugbowo · Benin City
            </p>
            <h2 className="mt-5 font-display text-[clamp(3.8rem,10.2vw,10rem)] leading-[0.77] tracking-[-0.045em] text-[#F7F5F0]">
              Drop in or book
              <span className="mt-3 block italic sm:mt-5">a station.</span>
            </h2>
          </div>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noreferrer"
            className="magnetic-button inline-flex shrink-0 items-center gap-3 rounded-full bg-[#F7F5F0] px-5 py-4 text-sm font-semibold text-[#111111] transition-colors hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#111111]"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            WhatsApp · Quick Print / Book
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <div className="grid gap-10 border-b border-white/15 py-10 sm:grid-cols-2 sm:py-12 lg:grid-cols-4 lg:gap-12">
          <div className="sm:col-span-2">
            <div className="flex items-center gap-2.5">
              <Image src="/netpoint-logo.png" alt="NetPoint CBT" width={1536} height={1024} className="h-16 w-24 object-contain" />
              <span className="text-sm font-semibold tracking-tight">Cyber Café · Ugbowo</span>
            </div>
            <p className="mt-4 max-w-md text-sm leading-6 text-white/55">
              Registration guidance, printing, document support and online services in Ugbowo. The UNIBEN Main Gate is a nearby landmark.
            </p>
            <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.12em] text-white/35">
              Managed by Mr. Edosa Ekhator
            </p>
          </div>

          <div>
            <h3 className="font-mono text-[9px] font-medium uppercase tracking-[0.18em] text-white/45">Opening hours · WAT</h3>
            <div className="mt-4 flex items-center gap-2.5" aria-live="polite">
              <span className={`relative flex h-2.5 w-2.5 ${hours.isOpen ? "" : "opacity-45"}`}>
                {hours.isOpen && <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-300 opacity-50" />}
                <span className={`relative inline-flex h-2.5 w-2.5 rounded-full ${hours.isOpen ? "bg-emerald-300" : "bg-white/35"}`} />
              </span>
              <span className="text-sm font-semibold">{hours.currentTime ? (hours.isOpen ? "Open now" : "Closed now") : "Mon–Sat · 7:30 AM–8 PM"}</span>
            </div>
            <p className="mt-2 pl-5 text-xs text-white/50">Mon–Sat · 7:30 AM–8:00 PM</p>
            <p className="mt-1 pl-5 text-xs text-white/50">Sunday · Closed</p>
            {hours.currentTime && (
              <p className="mt-3 pl-5 font-mono text-[9px] uppercase tracking-[0.1em] text-white/35">
                {hours.weekday} · {hours.currentTime} WAT
              </p>
            )}
          </div>

          <div>
            <h3 className="font-mono text-[9px] font-medium uppercase tracking-[0.18em] text-white/45">Find us</h3>
            <div className="mt-4 flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-white/55" aria-hidden="true" />
              <p className="text-sm leading-6 text-white/70">
                Ugbowo, near UNIBEN Main Gate,
                <br />Benin City, Edo State.
              </p>
            </div>
            <a href="#location" className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-[#F7F5F0] transition-colors hover:text-white/65">
              Directions &amp; details <ArrowDownRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-8 pt-8 sm:flex-row sm:justify-between">
          <div>
            <h3 className="font-mono text-[9px] font-medium uppercase tracking-[0.18em] text-white/40">Explore</h3>
            <nav className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-xs text-white/60" aria-label="Footer navigation">
              <a href="#services" className="transition-colors hover:text-white">Services</a>
              <a href="#gallery" className="transition-colors hover:text-white">Gallery</a>
              <a href="#checklist" className="transition-colors hover:text-white">JAMB Checklist</a>
              <button type="button" onClick={onOpenEnquiry} className="transition-colors hover:text-white">Enquire / Book</button>
              <Link href="/admin" className="transition-colors hover:text-white">Owner Portal</Link>
            </nav>
          </div>
          <p className="max-w-xl text-[10px] leading-relaxed text-white/35 sm:text-right">
            NetPoint CBT supports registrations and document preparation. Exam results and admission decisions are issued by the relevant institutions.
            <span className="mt-2 block">© {new Date().getFullYear()} NetPoint CBT · Ugbowo, Benin City</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
