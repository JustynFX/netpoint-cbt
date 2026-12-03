"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowLeft, ArrowRight, X } from "lucide-react";

interface GalleryImage {
  title: string;
  src: string;
  alt?: string;
  position: string;
  parallax: number;
  crop?: string;
}

export const GALLERY_IMAGES: GalleryImage[] = [
  {
    title: "Workstations",
    src: "/images/hero-cbt.png",
    alt: "AI-generated concept preview of people using computers in a cyber café",
    position: "left-[3%] top-[6%] w-[28%] aspect-[4/5] rotate-[-5deg] sm:left-[5%] sm:top-[6%] sm:w-[20%]",
    parallax: 1.3,
    crop: "38% center",
  },
  {
    title: "Express printing",
    src: "/images/service-print.png",
    alt: "AI-generated concept preview of document printing and binding services",
    position: "right-[3%] top-[5%] w-[27%] aspect-square rotate-[4deg] sm:right-[8%] sm:top-[6%] sm:w-[19%]",
    parallax: -1.5,
    crop: "center 48%",
  },
  {
    title: "Typing & portal support",
    src: "/images/service-typing.png",
    alt: "AI-generated concept preview of typing and online portal assistance",
    position: "left-[2%] top-[43%] w-[27%] aspect-[5/4] rotate-[3deg] sm:left-[15%] sm:top-[42%] sm:w-[18%]",
    parallax: 0.8,
    crop: "center 42%",
  },
  {
    title: "Registration support",
    src: "/images/service-jamb.png",
    alt: "AI-generated concept preview of exam registration support",
    position: "right-[2%] top-[42%] w-[28%] aspect-[4/5] rotate-[-4deg] sm:right-[15%] sm:top-[38%] sm:w-[17%]",
    parallax: -1.1,
    crop: "center 40%",
  },
  {
    title: "Profile code & portal support",
    src: "/images/service-portal-assistance.png",
    alt: "AI-generated concept preview of a staff member guiding a customer through an online portal",
    position: "left-[39%] top-[65%] w-[24%] aspect-[4/3] rotate-[-2deg] sm:left-[40%] sm:top-[67%] sm:w-[18%]",
    parallax: 1.8,
    crop: "center 45%",
  },
];

export function Gallery() {
  const galleryRef = useRef<HTMLElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
      const section = galleryRef.current;
      if (!section) return;
      section.querySelectorAll<HTMLElement>("[data-gallery-parallax]").forEach((card) => {
        const speed = Number(card.dataset.galleryParallax ?? 1);
        gsap.fromTo(
          card,
          { yPercent: -20 * speed, autoAlpha: 0 },
          {
            yPercent: 20 * speed,
            autoAlpha: 1,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top bottom",
              end: "bottom top",
              scrub: 1,
              invalidateOnRefresh: true,
            },
          }
        );
      });
    });
    return () => media.revert();
  }, []);

  useEffect(() => {
    if (selectedIndex === null) return;
    document.body.classList.add("gallery-lightbox-open");
    closeRef.current?.focus();
    const keyHandler = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedIndex(null);
      if (event.key === "ArrowRight") setSelectedIndex((current) => current === null ? null : (current + 1) % GALLERY_IMAGES.length);
      if (event.key === "ArrowLeft") setSelectedIndex((current) => current === null ? null : (current - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length);
      if (event.key === "Tab") {
        const buttons = document.querySelectorAll<HTMLElement>(".gallery-lightbox button:not([disabled])");
        const first = buttons[0];
        const last = buttons[buttons.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }
    };
    window.addEventListener("keydown", keyHandler);
    return () => {
      document.body.classList.remove("gallery-lightbox-open");
      window.removeEventListener("keydown", keyHandler);
      triggerRef.current?.focus();
    };
  }, [selectedIndex]);

  const selected = selectedIndex === null ? null : GALLERY_IMAGES[selectedIndex];

  return (
    <section ref={galleryRef} id="gallery" className="gallery-section relative overflow-hidden bg-[#F7F5F0] py-12 sm:py-16">
      <div className="relative mx-auto h-[760px] min-h-[42rem] max-w-[100rem] sm:h-[920px] lg:h-[100vh]">
        <div className="absolute left-5 top-7 z-30 sm:left-10 sm:top-10 lg:left-14">
          <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#0F5132] sm:text-[10px]">A place for good work</p>
          <p className="mt-1 text-xs text-[#5f5b55] sm:text-sm">NetPoint · Ugbowo</p>
        </div>

        {GALLERY_IMAGES.map((item, index) => (
          <button
            key={`${item.title}-${index}`}
            type="button"
            data-gallery-parallax={item.parallax}
            className={`gallery-card group absolute z-10 overflow-visible rounded-2xl text-left shadow-[0_24px_70px_rgba(36,31,23,0.16)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F5132] focus-visible:ring-offset-4 ${item.position}`}
            onClick={(event) => {
              triggerRef.current = event.currentTarget;
              setSelectedIndex(index);
            }}
            aria-label={`Open image: ${item.title}`}
          >
            <span className="gallery-card-inner relative block h-full w-full overflow-hidden rounded-2xl bg-[#E5E0D8]">
              <Image src={item.src} alt={item.alt ?? item.title} fill sizes="(max-width: 640px) 34vw, 22vw" className="gallery-card-image object-cover transition-transform duration-700 ease-out group-hover:scale-105 group-focus-visible:scale-105" style={{ objectPosition: item.crop ?? "center" }} />
            </span>
          </button>
        ))}

        <div className="pointer-events-none absolute inset-x-4 top-[40%] z-20 -translate-y-1/2 text-center sm:inset-x-12 sm:top-1/2">
          <h2 className="mt-3 font-display text-[clamp(2.8rem,9.3vw,9rem)] leading-[0.78] tracking-[-0.045em] text-[#111111] sm:mt-5">
            Built for everyday work.
            <span className="mt-2 block italic sm:mt-4">Wired for what&apos;s next.</span>
          </h2>
        </div>

        <p className="absolute bottom-5 right-5 z-30 max-w-32 text-right font-mono text-[8px] uppercase leading-relaxed tracking-[0.12em] text-[#777168] sm:bottom-9 sm:right-10 sm:max-w-none sm:text-[9px] lg:right-14">
          Ugbowo · Near UNIBEN Main Gate
        </p>
      </div>

      {selected && (
        <div role="dialog" aria-modal="true" aria-labelledby="gallery-lightbox-title" data-lenis-prevent className="gallery-lightbox fixed inset-0 z-[100] flex items-center justify-center bg-[#111111]/95 p-4 backdrop-blur-md sm:p-8" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelectedIndex(null); }}>
          <div className="relative w-full max-w-6xl">
            <div className="mb-4 flex items-start justify-between gap-6 text-[#F7F5F0]">
              <div>
                <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-white/50 sm:text-[10px]">{String(selectedIndex! + 1).padStart(2, "0")} / {String(GALLERY_IMAGES.length).padStart(2, "0")}</p>
                <h3 id="gallery-lightbox-title" className="mt-1 font-display text-3xl sm:text-4xl">{selected.title}</h3>
                <p className="mt-1 text-xs text-white/70 sm:text-sm">AI concept image</p>
              </div>
              <button ref={closeRef} type="button" onClick={() => setSelectedIndex(null)} className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/20 text-white transition hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-white" aria-label="Close gallery">
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <div className="relative flex h-[min(68vh,44rem)] w-full items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-[#201E1B]">
              <Image src={selected.src} alt={selected.alt ?? selected.title} fill sizes="90vw" className="object-contain" />
            </div>
            <div className="mt-4 flex items-center justify-end gap-2 text-white/65">
              <button type="button" onClick={() => setSelectedIndex((selectedIndex! - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length)} className="grid h-10 w-10 place-items-center rounded-full border border-white/20 transition hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-white" aria-label="Previous image"><ArrowLeft className="h-4 w-4" aria-hidden="true" /></button>
              <button type="button" onClick={() => setSelectedIndex((selectedIndex! + 1) % GALLERY_IMAGES.length)} className="grid h-10 w-10 place-items-center rounded-full border border-white/20 transition hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-white" aria-label="Next image"><ArrowRight className="h-4 w-4" aria-hidden="true" /></button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
