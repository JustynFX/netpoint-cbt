"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, FileText, Printer, X, type LucideIcon } from "lucide-react";
import type { ServiceCategory } from "@/lib/constants";

interface ServicesProps {
  onSelectService: (service: ServiceCategory) => void;
}

interface ServiceScene {
  title: string;
  description: string;
  category: ServiceCategory;
  image?: string;
  imageAlt?: string;
  icon: LucideIcon;
  specs: string[];
  action: string;
  note?: string;
}

export const SERVICES_DATA: ServiceScene[] = [
  {
    title: "JAMB & Exam Registration",
    description:
      "Prepare and complete your exam registration with local, guided support from profile setup through slip printing.",
    category: "JAMB, Post-UTME & Exam Registration",
    image: "/images/service-jamb.webp",
    imageAlt: "AI-generated concept image of exam registration support",
    icon: FileText,
    specs: ["Biometrics", "Profile setup", "Slip printing"],
    action: "Enquire about registration",
  },
  {
    title: "Express Document Printing",
    description:
      "Get exam slips, past questions and project documents printed, scanned or bound at the Ugbowo centre.",
    category: "High-Speed Printing, Photocopy & Binding",
    image: "/images/service-print.webp",
    imageAlt: "AI-generated concept image of printing and project binding services",
    icon: Printer,
    specs: ["Exam slips", "Past questions", "Project binding"],
    action: "Enquire about printing",
  },
  {
    title: "Professional Typing & Formatting",
    description:
      "Prepare clear, well-formatted assignments, letters and documents, with help for online portal uploads.",
    category: "Document Typing & Online Applications",
    image: "/images/service-typing.webp",
    imageAlt: "AI-generated concept image of document typing and portal support",
    icon: FileText,
    specs: ["Assignments", "Letters", "Portal uploads"],
    action: "Enquire about typing",
  },
  {
    title: "Profile Code & Portal Support",
    description:
      "Get guided assistance with profile codes, NIN mismatches, biometrics and common portal issues.",
    category: "Profile Code / Biometric / Portal Issue",
    image: "/images/service-portal-assistance.webp",
    imageAlt: "AI-generated concept image of a staff member guiding a customer through an online portal",
    icon: FileText,
    specs: ["Profile code help", "NIN & biometric guidance", "Portal troubleshooting"],
    action: "Ask for portal help",
    note: "Official JAMB and examination results are issued only by the exam body.",
  },
];

function ServiceVisual({ service, index, onViewImage }: { service: ServiceScene; index: number; onViewImage: (service: ServiceScene) => void }) {
  const Icon = service.icon;
  return (
    <div
      data-service-visual
      className={`service-visual absolute inset-0 overflow-hidden rounded-[2rem] border border-[#E5E0D8] bg-[#FFFEFA] shadow-[0_8px_24px_rgba(45,38,25,0.12)] ${index === 0 ? "" : "invisible"}`}
    >
      {service.image ? (
        <>
          <button type="button" onClick={() => onViewImage(service)} aria-label={`View concept image for ${service.title}`} className="absolute inset-0 z-10 cursor-zoom-in focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0F5132]">
            <Image src={service.image} alt={service.imageAlt ?? ""} fill loading="lazy" decoding="async" sizes="(max-width: 1024px) 82vw, 38vw" className="object-cover" />
          </button>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-white/5" />
        </>
      ) : (
        <div className="service-placeholder-frame relative flex h-full flex-col items-center justify-center overflow-hidden bg-[#171714] px-8 text-center text-[#F7F5F0]">
          <div className="service-placeholder-grid pointer-events-none absolute inset-0 opacity-50" aria-hidden="true" />
          <span className="relative grid h-24 w-24 place-items-center rounded-[1.5rem] border border-white/15 bg-white/[0.06] shadow-[0_8px_24px_rgba(0,0,0,0.22)] sm:h-32 sm:w-32">
            <Icon className="h-11 w-11 sm:h-14 sm:w-14" strokeWidth={1.2} aria-hidden="true" />
          </span>
          <span className="relative mt-6 font-display text-2xl sm:text-4xl">Portal assistance</span>
          <span className="relative mt-3 rounded-full border border-white/20 bg-white/[0.06] px-3 py-1.5 font-mono text-[8px] uppercase tracking-[0.16em] text-white/65 sm:text-[9px]">
            Placeholder visual · add image URL
          </span>
        </div>
      )}
    </div>
  );
}

export function Services({ onSelectService }: ServicesProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const activeIndexRef = useRef(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedImage, setSelectedImage] = useState<ServiceScene | null>(null);
  const activeService = SERVICES_DATA[activeIndex];

  useEffect(() => {
    if (!selectedImage) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedImage(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedImage]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    const section = sectionRef.current;
    if (!section) return;

    const context = gsap.context(() => {
      media.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const stage = stageRef.current;
        const progress = progressRef.current;
        if (!stage) return;

        const visuals = Array.from(stage.querySelectorAll<HTMLElement>("[data-service-visual]"));
        gsap.set(visuals, { autoAlpha: 0, scale: 0.92, rotation: -6 });
        gsap.set(visuals[0], { autoAlpha: 1, scale: 1, rotation: 0 });

        const transitionStart = 0.62;
        const transitionDuration = 0.38;
        const textSwitchOffset = transitionStart + transitionDuration / 2;
        let timeline: gsap.core.Timeline;
        timeline = gsap.timeline({
          onUpdate: () => {
            const playhead = timeline.time();
            const nextIndex = Math.min(
              SERVICES_DATA.length - 1,
              Math.max(0, Math.floor(playhead - textSwitchOffset + 1))
            );
            if (nextIndex !== activeIndexRef.current) {
              activeIndexRef.current = nextIndex;
              setActiveIndex(nextIndex);
            }
            if (progress) gsap.set(progress, { scaleY: timeline.progress() });
          },
          scrollTrigger: {
            trigger: section,
            pin: stage,
            start: "top top+=72",
            end: () => `+=${window.innerHeight * (SERVICES_DATA.length - 1)}`,
            scrub: 1,
            pinSpacing: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        visuals.forEach((visual, index) => {
          if (index === visuals.length - 1) return;
          const transitionAt = index + transitionStart;
          timeline.to(visual, { autoAlpha: 0, scale: 0.94, rotation: 6, duration: transitionDuration }, transitionAt);
          timeline.fromTo(
            visuals[index + 1],
            { autoAlpha: 0, scale: 0.9, rotation: -6 },
            { autoAlpha: 1, scale: 1, rotation: 0, duration: transitionDuration },
            transitionAt
          );
        });
      });
    }, section);

    return () => {
      media.revert();
      context.revert();
    };
  }, []);

  useEffect(() => {
    if (activeIndex === 0) return;
    const section = sectionRef.current;
    if (!section || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const context = gsap.context(() => {
      const copies = section.querySelectorAll<HTMLElement>("[data-service-copy]");
      gsap.fromTo(copies, { autoAlpha: 0.5, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.32, ease: "power2.out", overwrite: true });
    }, section);
    return () => context.revert();
  }, [activeIndex]);

  return (
    <section id="services" ref={sectionRef} className="services-section bg-[#F7F5F0] text-[#111111]">
      <div ref={stageRef} className="service-desktop-stage relative hidden h-[calc(100svh-4.5rem)] min-h-[40rem] overflow-hidden bg-[#F7F5F0] lg:block">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_52%,rgba(229,224,216,0.5),transparent_52%)]" aria-hidden="true" />
        <div className="relative mx-auto grid h-full max-w-[90rem] grid-cols-[minmax(0,0.95fr)_minmax(24rem,1.2fr)_minmax(0,0.95fr)] items-center gap-10 px-16 py-16 xl:gap-14">
          <div className="absolute left-16 right-16 top-7 flex items-start justify-between">
            <div>
              <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-[#777168]">NETPOINT CBT · UGBOWO</p>
              <h2 className="mt-2 font-display text-3xl text-[#111111]">Services, in focus.</h2>
            </div>
            <p className="font-mono text-[9px] uppercase tracking-[0.15em] text-[#777168]">Scroll to move through the service desk</p>
          </div>

          <div data-service-copy className="relative z-20 min-w-0">
            <p className="font-mono text-sm tracking-[0.15em] text-[#777168]">
              <span className="text-[#111111]">{String(activeIndex + 1).padStart(2, "0")}</span>
              <span className="px-2 text-[#B7B0A5]">/</span>
              {String(SERVICES_DATA.length).padStart(2, "0")}
            </p>
            <h3 className="mt-5 max-w-[23rem] font-display text-[clamp(3.2rem,5.3vw,6.3rem)] leading-[0.86] tracking-[-0.045em] text-[#111111]">
              {activeService.title}
            </h3>
            <ul className="mt-7 space-y-2.5">
              {activeService.specs.map((spec) => (
                <li key={spec} className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.13em] text-[#68635a]">
                  <span className="h-1 w-1 rounded-full bg-[#0F5132]" aria-hidden="true" />
                  {spec}
                </li>
              ))}
            </ul>
          </div>

          <div className="relative h-[min(61vh,38rem)] min-h-[28rem]">
            {SERVICES_DATA.map((service, index) => (
              <ServiceVisual key={service.title} service={service} index={index} onViewImage={setSelectedImage} />
            ))}
          </div>

          <div data-service-copy className="relative z-20 min-w-0">
            <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#777168]">{activeService.category}</p>
            <p className="mt-5 max-w-sm text-sm leading-7 text-[#5f5b55]">{activeService.description}</p>
            {activeService.note && (
              <p className="mt-4 max-w-sm border-l-2 border-[#D97706] pl-3 text-xs leading-5 text-[#6b5540]">{activeService.note}</p>
            )}
            <button
              type="button"
              onClick={() => onSelectService(activeService.category)}
              className="magnetic-button mt-8 inline-flex items-center gap-3 rounded-full bg-[#0F5132] px-5 py-3.5 text-xs font-semibold tracking-wide text-white transition-colors hover:bg-[#0A3D25] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F5132] focus-visible:ring-offset-2"
            >
              {activeService.action}<ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="absolute bottom-1/2 right-8 z-30 flex translate-y-1/2 flex-col items-center gap-3" aria-label={`Service ${activeIndex + 1} of ${SERVICES_DATA.length}`}>
          <span className="font-mono text-[8px] text-[#777168]">01</span>
          <div className="h-32 w-px overflow-hidden bg-[#E5E0D8]">
            <div ref={progressRef} className="h-full w-full origin-top scale-y-0 bg-[#0F5132]" />
          </div>
          <span className="font-mono text-[8px] text-[#777168]">04</span>
        </div>
      </div>

      <div className="service-mobile-list mx-auto max-w-3xl px-5 py-16 lg:hidden">
        <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#0F5132]">NETPOINT CBT · UGBOWO</p>
        <h2 className="mt-3 font-display text-5xl leading-[0.9] tracking-tight text-[#111111]">Our services.</h2>
        <div className="mt-8 space-y-4">
          {SERVICES_DATA.map((service, index) => {
            const Icon = service.icon;
            return (
              <article key={service.title} className="overflow-hidden rounded-2xl border border-[#E5E0D8] bg-[#FFFEFA]">
                <div className="relative h-52 overflow-hidden bg-[#171714]">
                  {service.image ? (
                    <>
                      <button type="button" onClick={() => setSelectedImage(service)} aria-label={`View concept image for ${service.title}`} className="absolute inset-0 cursor-zoom-in focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0F5132]">
                        <Image src={service.image} alt={service.imageAlt ?? ""} fill loading="lazy" decoding="async" sizes="90vw" className="object-cover" />
                      </button>
                    </>
                  ) : (
                    <div className="service-placeholder-grid flex h-full flex-col items-center justify-center gap-3 text-[#F7F5F0]">
                      <Icon className="h-10 w-10" aria-hidden="true" />
                      <span className="rounded-full border border-white/20 px-3 py-1 font-mono text-[8px] uppercase tracking-[0.15em]">Placeholder · add image URL</span>
                    </div>
                  )}
                  <span className="absolute right-3 top-3 rounded-full bg-[#F7F5F0]/90 px-3 py-1 font-mono text-[9px] text-[#111111]">0{index + 1} / 04</span>
                </div>
                <div className="p-5 sm:p-6">
                  <h3 className="font-display text-3xl leading-none text-[#111111]">{service.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-[#5f5b55]">{service.description}</p>
                  {service.note && <p className="mt-3 border-l-2 border-[#D97706] pl-3 text-xs leading-5 text-[#6b5540]">{service.note}</p>}
                  <p className="mt-4 font-mono text-[8px] uppercase leading-5 tracking-[0.08em] text-[#777168]">{service.specs.join(" · ")}</p>
                  <button type="button" onClick={() => onSelectService(service.category)} className="magnetic-button mt-5 inline-flex items-center gap-2 rounded-full bg-[#0F5132] px-4 py-3 text-xs font-semibold text-white">
                    {service.action}<ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {selectedImage?.image && (
        <div role="dialog" aria-modal="true" aria-label={`AI concept image for ${selectedImage.title}`} data-lenis-prevent className="service-image-lightbox fixed inset-0 z-[100] flex items-center justify-center bg-[#111111]/95 p-4 sm:p-8" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelectedImage(null); }}>
          <div className="relative w-full max-w-6xl">
            <div className="mb-4 flex items-start justify-between gap-6 text-[#F7F5F0]">
              <div>
                <h3 className="font-display text-3xl sm:text-4xl">{selectedImage.title}</h3>
                <p className="mt-1 text-xs text-white/70 sm:text-sm">AI concept image</p>
              </div>
              <button type="button" onClick={() => setSelectedImage(null)} className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/20 text-white transition hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-white" aria-label="Close image">
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <div className="relative h-[min(68vh,44rem)] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#201E1B]">
              <Image src={selectedImage.image} alt={selectedImage.imageAlt ?? selectedImage.title} fill loading="lazy" decoding="async" sizes="90vw" className="object-contain" />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
