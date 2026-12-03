"use client";

import { useState } from "react";
import { CalendarCheck, Check, RotateCcw } from "lucide-react";
import type { ServiceCategory } from "@/lib/constants";

interface JambChecklistProps {
  onOpenEnquiry: (service?: ServiceCategory) => void;
}

const checklistItems = [
  { id: "nin", label: "NIN Slip", detail: "Check that your name and date of birth match your registration documents." },
  { id: "profile", label: "JAMB Profile Code", detail: "Bring your 10-character profile code. If needed, request it from your personal SIM using 55019 or 66019." },
  { id: "contact", label: "Valid Email & Phone Number", detail: "Use an email and phone number you can access for registration updates." },
  { id: "olevel", label: "O'Level Results (WAEC/NECO)", detail: "Bring clear results or let the team know if you are registering with awaiting results." },
  { id: "photo", label: "Passport Photo Guidelines", detail: "No glasses, tinted shades, hats or face caps. Keep both ears visible and use a plain light background." },
];

type Props = JambChecklistProps;

export function JambChecklist({ onOpenEnquiry }: Props) {
  const [checkedIds, setCheckedIds] = useState<string[]>([]);
  const toggle = (id: string) => setCheckedIds((current) => current.includes(id) ? current.filter((entry) => entry !== id) : [...current, id]);
  const progress = Math.round(checkedIds.length / checklistItems.length * 100);

  return (
    <section id="checklist" className="checklist-section bg-[#F7F5F0] py-24 text-[#111111]">
      <div className="mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-14">
        <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:gap-16">
          <div>
            <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#0F5132] sm:text-[10px]">Before you visit · JAMB registration</p>
            <h2 className="mt-4 max-w-4xl font-display text-[clamp(3.2rem,7vw,7.25rem)] leading-[0.82] tracking-[-0.045em] text-[#111111]">
              WHAT TO BRING FOR JAMB REGISTRATION
            </h2>
            <p className="mt-6 max-w-2xl text-sm leading-6 text-[#5f5b55] sm:text-base sm:leading-7">
              Tick off your essentials before you set out for the Ugbowo centre. You can ask the team if anything is unclear.
            </p>
          </div>

          <div className="reveal-card rounded-3xl border border-[#E5E0D8] bg-[#FFFEFA] p-5 sm:p-7">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#777168]">Your preparation</p>
                <p className="mt-1 text-sm font-semibold text-[#111111]">{checkedIds.length} of {checklistItems.length} items ready</p>
              </div>
              {checkedIds.length > 0 && (
                <button type="button" onClick={() => setCheckedIds([])} className="inline-flex items-center gap-1.5 rounded-full border border-[#E5E0D8] px-3 py-2 text-[10px] font-semibold text-[#5f5b55] transition hover:border-[#0F5132] hover:text-[#0F5132]">
                  <RotateCcw className="h-3 w-3" aria-hidden="true" />Reset
                </button>
              )}
            </div>
            <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-[#E5E0D8]" role="progressbar" aria-label="Checklist progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress}>
              <div className="h-full rounded-full bg-[#0F5132] transition-[width] duration-500" style={{ width: `${progress}%` }} />
            </div>
            <div className="mt-5 flex flex-wrap gap-2.5">
              {checklistItems.map((item) => {
                const checked = checkedIds.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => toggle(item.id)}
                    aria-pressed={checked}
                    title={item.detail}
                    className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-2.5 text-left text-xs font-semibold leading-4 transition-colors sm:text-sm ${checked ? "border-[#0F5132] bg-[#0F5132] text-white" : "border-[#E5E0D8] bg-[#F7F5F0] text-[#292722] hover:border-[#0F5132]"}`}
                  >
                    <span className={`grid h-4 w-4 shrink-0 place-items-center rounded-full border ${checked ? "border-white/50 bg-white/15" : "border-[#B7B0A5]"}`}>
                      {checked && <Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" />}
                    </span>
                    {item.label}
                  </button>
                );
              })}
            </div>
            <p className="mt-5 text-xs leading-5 text-[#777168]">
              {checkedIds.length === checklistItems.length
                ? "All set. Contact the team to confirm your visit."
                : "Tap an item when it is ready. Hover or focus an item for a quick reminder."}
            </p>
            <button type="button" onClick={() => onOpenEnquiry("JAMB, Post-UTME & Exam Registration")} className="magnetic-button mt-6 inline-flex items-center gap-2 rounded-full bg-[#0F5132] px-5 py-3 text-xs font-semibold text-white transition-colors hover:bg-[#0A3D25]">
              <CalendarCheck className="h-4 w-4" aria-hidden="true" />Enquire about registration
            </button>
          </div>
        </div>

        <p className="mt-8 border-l-2 border-[#D97706] pl-4 text-xs leading-5 text-[#6b5540]">
          NetPoint provides registration and preparation support. Official examination results are issued by the relevant exam body.
        </p>
      </div>
    </section>
  );
}
