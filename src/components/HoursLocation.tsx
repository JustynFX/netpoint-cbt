"use client";

import { CalendarCheck, Clock3, MapPin } from "lucide-react";

const unibenGateMapUrl =
  "https://www.openstreetmap.org/export/embed.html?bbox=5.601%2C6.398%2C5.617%2C6.408&layer=mapnik&marker=6.402806%2C5.608944";
const unibenGateMapLink =
  "https://www.openstreetmap.org/?mlat=6.402806&mlon=5.608944#map=16/6.402806/5.608944";

interface HoursLocationProps {
  onOpenEnquiry: () => void;
}

export function HoursLocation({ onOpenEnquiry }: HoursLocationProps) {
  return (
    <section id="location" className="closing-section bg-[#111111] pb-24 pt-24 text-[#F7F5F0] sm:pt-32">
      <div className="mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-14">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:gap-20">
          <div>
            <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#D97706] sm:text-[10px]">Plan your visit · Ugbowo, Benin City</p>
            <h2 className="mt-4 max-w-4xl font-display text-[clamp(3.5rem,8vw,8.5rem)] leading-[0.8] tracking-[-0.045em] text-[#F7F5F0]">
              Find us in
              <span className="mt-3 block italic sm:mt-5">Ugbowo.</span>
            </h2>
            <p className="mt-7 max-w-xl text-sm leading-6 text-white/60 sm:text-base sm:leading-7">
              Find NetPoint CBT at Ugbowo, close to the UNIBEN Main Gate in Benin City. Walk in or enquire ahead so the team can help plan your visit.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            <div className="reveal-card rounded-2xl border border-white/10 bg-white/[0.035] p-5 sm:p-6">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#0F5132]/35 text-[#86C49A]">
                  <Clock3 className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-[#F7F5F0]">Opening hours</h3>
                  <p className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.12em] text-white/45">West Africa Time · WAT</p>
                </div>
              </div>
              <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
                <span className="text-xs text-white/55">Monday – Saturday</span>
                <span className="font-mono text-xs text-[#F7F5F0]">7:30 AM – 8:00 PM</span>
              </div>
              <div className="mt-3 flex items-center justify-between">
                <span className="text-xs text-white/55">Sunday</span>
                <span className="font-mono text-xs text-white/65">Closed</span>
              </div>
            </div>

            <div className="reveal-card rounded-2xl border border-white/10 bg-white/[0.035] p-5 sm:p-6">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#D97706]/15 text-[#F6B45A]">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-[#F7F5F0]">Ugbowo centre</h3>
                  <p className="mt-0.5 text-[10px] text-white/45">Near UNIBEN Main Gate</p>
                </div>
              </div>
              <p className="mt-5 border-t border-white/10 pt-4 text-sm leading-6 text-white/70">
                Ugbowo, Benin City,<br />Edo State, Nigeria.
              </p>
              <p className="mt-2 text-xs leading-5 text-white/45">Along the Ugbowo corridor, accessible from UNIBEN Main Gate and Ekosodin Junction.</p>
            </div>
          </div>
        </div>

        <div className="mt-12 overflow-hidden rounded-3xl border border-white/10 bg-white/[0.035] p-2 sm:mt-16 sm:p-3">
          <div className="flex flex-col justify-between gap-3 px-3 pb-4 pt-2 sm:flex-row sm:items-end sm:px-4">
            <div>
              <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#D97706]">Interactive area map</p>
              <h3 className="mt-1 text-sm font-semibold text-[#F7F5F0]">Ugbowo, Benin City</h3>
            </div>
            <a href={unibenGateMapLink} target="_blank" rel="noreferrer" className="text-xs font-semibold text-white/70 underline decoration-white/25 underline-offset-4 transition-colors hover:text-white">
              Open map in a new tab
            </a>
          </div>
          <iframe
            title="Live map centered on the University of Benin Ugbowo Main Gate"
            src={unibenGateMapUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-[19rem] w-full rounded-2xl border-0 bg-[#E5E0D8] sm:h-[24rem]"
          />
          <p className="px-3 pb-2 pt-3 text-[10px] leading-5 text-white/45 sm:px-4">
            NetPoint is nearby in Ugbowo, close to the UNIBEN Main Gate. The map marker shows the university gate, not an exact NetPoint pin.
          </p>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-6 border-t border-white/10 pt-8 sm:flex-row sm:items-center">
          <div>
            <p className="font-mono text-[9px] uppercase tracking-[0.17em] text-white/40">Managed by Mr. Edosa Ekhator</p>
            <p className="mt-2 text-xs text-white/60">Questions about registration, printing or your visit?</p>
          </div>
          <button type="button" onClick={onOpenEnquiry} className="magnetic-button inline-flex items-center gap-3 rounded-full bg-[#0F5132] px-6 py-4 text-sm font-semibold text-white transition-colors hover:bg-[#176A42] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#86C49A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#111111]">
            <CalendarCheck className="h-4 w-4" aria-hidden="true" />
            Enquire Now
          </button>
        </div>
      </div>
    </section>
  );
}
