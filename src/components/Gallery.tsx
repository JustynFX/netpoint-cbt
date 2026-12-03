"use client";

import Image from "next/image";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Flip } from "gsap/Flip";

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
    src: "/images/hero-cbt.webp",
    alt: "AI-generated concept preview of people using computers in a cyber café",
    position: "left-[3%] top-[6%] w-[28%] aspect-[4/5] rotate-[-5deg] sm:left-[5%] sm:top-[6%] sm:w-[20%]",
    parallax: 1.3,
    crop: "38% center",
  },
  {
    title: "Express printing",
    src: "/images/service-print.webp",
    alt: "AI-generated concept preview of document printing and binding services",
    position: "right-[3%] top-[5%] w-[27%] aspect-square rotate-[4deg] sm:right-[8%] sm:top-[6%] sm:w-[19%]",
    parallax: -1.5,
    crop: "center 48%",
  },
  {
    title: "Typing & portal support",
    src: "/images/service-typing.webp",
    alt: "AI-generated concept preview of typing and online portal assistance",
    position: "left-[2%] top-[43%] w-[27%] aspect-[5/4] rotate-[3deg] sm:left-[15%] sm:top-[42%] sm:w-[18%]",
    parallax: 0.8,
    crop: "center 42%",
  },
  {
    title: "Registration support",
    src: "/images/service-jamb.webp",
    alt: "AI-generated concept preview of exam registration support",
    position: "right-[2%] top-[42%] w-[28%] aspect-[4/5] rotate-[-4deg] sm:right-[15%] sm:top-[38%] sm:w-[17%]",
    parallax: -1.1,
    crop: "center 40%",
  },
  {
    title: "Profile code & portal support",
    src: "/images/service-portal-assistance.webp",
    alt: "AI-generated concept preview of a staff member guiding a customer through an online portal",
    position: "left-[39%] top-[65%] w-[24%] aspect-[4/3] rotate-[-2deg] sm:left-[40%] sm:top-[67%] sm:w-[18%]",
    parallax: 1.8,
    crop: "center 45%",
  },
];

interface CardOrigin {
  parent: Node;
  nextSibling: ChildNode | null;
  className: string;
  styleAttribute: string | null;
}

function setLenisPaused(paused: boolean) {
  window.dispatchEvent(
    new CustomEvent("netpoint:lenis-control", { detail: paused ? "stop" : "start" })
  );
}

export function Gallery({ theme }: { theme: "light" | "dark" }) {
  const [portalRoot, setPortalRoot] = useState<HTMLElement | null>(null);
  const galleryRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLButtonElement>(null);
  const captionRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const statementRef = useRef<HTMLHeadingElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const clickedCardRef = useRef<HTMLButtonElement | null>(null);
  const cardOriginRef = useRef<CardOrigin | null>(null);
  const flipStateRef = useRef<ReturnType<typeof Flip.getState> | null>(null);
  const selectedIndexRef = useRef<number | null>(null);
  const closingRef = useRef(false);
  const openAnimationsRef = useRef<gsap.core.Animation[]>([]);
  const closingContextRef = useRef<gsap.Context | null>(null);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  useEffect(() => {
    setPortalRoot(document.body);
  }, []);

  useEffect(() => {
    gsap.registerPlugin(Flip, ScrollTrigger);
    const media = gsap.matchMedia();
    const section = galleryRef.current;
    if (!section) return;
    const context = gsap.context(() => {
      media.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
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
                id: `gallery-card-${card.dataset.galleryIndex}`,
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
    }, section);
    return () => {
      media.revert();
      context.revert();
    };
  }, []);

  const closeShowcase = useCallback(() => {
    const card = clickedCardRef.current;
    const origin = cardOriginRef.current;
    if (!card || !origin || selectedIndexRef.current === null || closingRef.current) return;

    closingRef.current = true;
    openAnimationsRef.current.forEach((animation) => animation.kill());
    openAnimationsRef.current = [];
    gsap.killTweensOf([captionRef.current, closeRef.current]);

    const expandedState = Flip.getState(card);
    card.className = origin.className;
    if (origin.styleAttribute === null) card.removeAttribute("style");
    else card.setAttribute("style", origin.styleAttribute);
    const nextSibling = origin.nextSibling?.parentNode === origin.parent ? origin.nextSibling : null;
    origin.parent.insertBefore(card, nextSibling);

    const otherCards = Array.from(
      galleryRef.current?.querySelectorAll<HTMLElement>("[data-gallery-card]") ?? []
    ).filter((item) => item !== card);
    const statement = statementRef.current;

    let closingContext: gsap.Context | null = null;
    const finishClose = () => {
      const triggerId = `gallery-card-${selectedIndexRef.current}`;
      ScrollTrigger.getById(triggerId)?.enable();
      document.body.classList.remove("gallery-lightbox-open");
      setLenisPaused(false);
      triggerRef.current?.focus();
      clickedCardRef.current = null;
      cardOriginRef.current = null;
      flipStateRef.current = null;
      selectedIndexRef.current = null;
      closingRef.current = false;
      setSelectedIndex(null);
      ScrollTrigger.update();
      closingContext?.kill(false);
      closingContextRef.current = null;
    };

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    closingContext = gsap.context(() => {
      Flip.from(expandedState, {
        duration: reduceMotion ? 0.01 : 0.9,
        ease: "power3.inOut",
        absolute: true,
        scale: true,
        onComplete: finishClose,
      });
      if (backdropRef.current) gsap.to(backdropRef.current, { autoAlpha: 0, duration: reduceMotion ? 0.01 : 0.8, ease: "power2.inOut" });
      if (captionRef.current) gsap.to([captionRef.current, closeRef.current], { autoAlpha: 0, duration: reduceMotion ? 0.01 : 0.25, ease: "power2.out" });
      if (otherCards.length) gsap.to(otherCards, { autoAlpha: 1, scale: 1, x: 0, y: 0, duration: reduceMotion ? 0.01 : 0.8, ease: "power2.inOut", overwrite: "auto" });
      if (statement) gsap.to(statement, { autoAlpha: 1, scale: 1, x: 0, y: 0, duration: reduceMotion ? 0.01 : 0.8, ease: "power2.inOut", overwrite: "auto" });
    }, galleryRef.current ?? undefined);
    closingContextRef.current = closingContext;
  }, []);

  const openImage = (index: number, card: HTMLButtonElement) => {
    if (selectedIndexRef.current !== null) return;

    const parent = card.parentNode;
    if (!parent) return;
    selectedIndexRef.current = index;
    closingRef.current = false;
    clickedCardRef.current = card;
    triggerRef.current = card;
    cardOriginRef.current = {
      parent,
      nextSibling: card.nextSibling,
      className: card.className,
      styleAttribute: card.getAttribute("style"),
    };
    flipStateRef.current = Flip.getState(card);
    ScrollTrigger.getById(`gallery-card-${index}`)?.disable(false);
    document.body.classList.add("gallery-lightbox-open");
    setLenisPaused(true);
    setSelectedIndex(index);
  };

  useLayoutEffect(() => {
    if (selectedIndex === null) return;
    const card = clickedCardRef.current;
    const frame = frameRef.current;
    const startState = flipStateRef.current;
    if (!card || !frame || !startState) return;

    card.className = "gallery-card-expanded";
    card.style.removeProperty("transform");
    card.style.removeProperty("opacity");
    card.style.removeProperty("visibility");
    frame.insertBefore(card, frame.firstChild);

    const otherCards = Array.from(
      galleryRef.current?.querySelectorAll<HTMLElement>("[data-gallery-card]") ?? []
    ).filter((item) => item !== card);
    const drift = otherCards.map((item) => {
      const bounds = item.getBoundingClientRect();
      const xDirection = bounds.left + bounds.width / 2 < window.innerWidth / 2 ? -1 : 1;
      const yDirection = bounds.top + bounds.height / 2 < window.innerHeight / 2 ? -1 : 1;
      return { x: xDirection * 24, y: yDirection * 18 };
    });

    const backdrop = backdropRef.current;
    const statement = statementRef.current;
    const cardBounds = card.getBoundingClientRect();
    const statementBounds = statement?.getBoundingClientRect();
    const statementDrift = statementBounds
      ? {
          x: statementBounds.left + statementBounds.width / 2 < cardBounds.left + cardBounds.width / 2 ? -14 : 14,
          y: statementBounds.top + statementBounds.height / 2 < cardBounds.top + cardBounds.height / 2 ? -18 : 18,
        }
      : { x: 0, y: 22 };
    const controls = [captionRef.current, closeRef.current].filter(
      (item): item is HTMLButtonElement | HTMLDivElement => item !== null
    );

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fadeDuration = reduceMotion ? 0.01 : 0.8;
    const animationContext = gsap.context(() => {
      if (backdrop) openAnimationsRef.current.push(gsap.to(backdrop, { autoAlpha: 1, duration: fadeDuration, ease: "power2.inOut" }));
      if (statement) openAnimationsRef.current.push(gsap.to(statement, { autoAlpha: 0, scale: 0.9, ...statementDrift, duration: fadeDuration, ease: "power2.inOut", overwrite: "auto" }));
      otherCards.forEach((item, cardIndex) => {
        openAnimationsRef.current.push(
          gsap.to(item, { autoAlpha: 0, scale: 0.9, ...drift[cardIndex], duration: fadeDuration, ease: "power2.inOut", overwrite: "auto" })
        );
      });
      const flip = Flip.from(startState, {
        duration: reduceMotion ? 0.01 : 1.1,
        ease: "power3.inOut",
        absolute: true,
        scale: true,
        onComplete: () => {
          animationContext.add(() => gsap.to(controls, { autoAlpha: 1, duration: reduceMotion ? 0.01 : 0.4, ease: "power2.out" }));
          closeRef.current?.focus();
        },
      });
      openAnimationsRef.current.push(flip);
    }, galleryRef.current ?? undefined);
    return () => animationContext.kill(false);
  }, [selectedIndex, portalRoot]);

  useEffect(() => () => {
    openAnimationsRef.current.forEach((animation) => animation.kill());
    openAnimationsRef.current = [];
    closingContextRef.current?.kill(false);
    const card = clickedCardRef.current;
    const origin = cardOriginRef.current;
    if (card && origin) {
      card.className = origin.className;
      if (origin.styleAttribute === null) card.removeAttribute("style");
      else card.setAttribute("style", origin.styleAttribute);
      const nextSibling = origin.nextSibling?.parentNode === origin.parent ? origin.nextSibling : null;
      origin.parent.insertBefore(card, nextSibling);
    }
    if (selectedIndexRef.current !== null) {
      document.body.classList.remove("gallery-lightbox-open");
      setLenisPaused(false);
    }
  }, []);

  useEffect(() => {
    if (selectedIndex === null) return;
    const keyHandler = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeShowcase();
      if (event.key === "Tab") {
        event.preventDefault();
        closeRef.current?.focus();
      }
    };
    window.addEventListener("keydown", keyHandler);
    return () => window.removeEventListener("keydown", keyHandler);
  }, [selectedIndex, closeShowcase]);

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
            data-gallery-index={index}
            data-gallery-card
            className={`gallery-card group absolute z-10 cursor-pointer overflow-visible rounded-2xl text-left shadow-[0_8px_24px_rgba(36,31,23,0.12)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F5132] focus-visible:ring-offset-4 ${item.position}`}
            onClick={(event) => openImage(index, event.currentTarget)}
            onPointerEnter={(event) => {
              if (event.pointerType !== "mouse") return;
              const image = event.currentTarget.querySelector("img");
              if (image) gsap.to(image, { scale: 1.03, duration: 0.6, ease: "power2.out", overwrite: "auto" });
            }}
            onPointerLeave={(event) => {
              const image = event.currentTarget.querySelector("img");
              if (image) gsap.to(image, { scale: 1, duration: 0.6, ease: "power2.out", overwrite: "auto" });
            }}
            aria-label={`Open image: ${item.title}`}
          >
            <span className="gallery-card-inner relative block h-full w-full overflow-hidden rounded-2xl bg-[#E5E0D8]">
              <Image src={item.src} alt={item.alt ?? item.title} fill loading="lazy" decoding="async" sizes="(max-width: 640px) 34vw, 22vw" className="gallery-card-image object-cover" style={{ objectPosition: item.crop ?? "center" }} />
            </span>
          </button>
        ))}

        <div className="gallery-statement-wrap pointer-events-none absolute inset-x-4 top-[40%] z-20 -translate-y-1/2 text-center sm:inset-x-12 sm:top-1/2">
          <h2 ref={statementRef} className="gallery-statement mt-3 font-display text-[clamp(2.8rem,9.3vw,9rem)] leading-[0.78] tracking-[-0.045em] text-[#111111] sm:mt-5">
            Built for everyday work.
            <span className="mt-2 block italic sm:mt-4">Wired for what&apos;s next.</span>
          </h2>
        </div>

        <p className="absolute bottom-5 right-5 z-30 max-w-32 text-right font-mono text-[8px] uppercase leading-relaxed tracking-[0.12em] text-[#777168] sm:bottom-9 sm:right-10 sm:max-w-none sm:text-[9px] lg:right-14">
          Ugbowo · Near UNIBEN Main Gate
        </p>
      </div>

      {selected && portalRoot && createPortal(
        <div role="dialog" aria-modal="true" aria-labelledby="gallery-title" data-theme={theme} data-lenis-prevent className="gallery-showcase fixed inset-0 z-[100] flex items-center justify-center">
          <button ref={backdropRef} type="button" tabIndex={-1} aria-label="Close image showcase" className="gallery-showcase-backdrop absolute inset-0 opacity-0" onClick={closeShowcase} />
          <div ref={frameRef} className="gallery-showcase-frame relative z-50 h-[75vh] w-[90vw] max-w-5xl rounded-2xl">
            <button ref={closeRef} type="button" onClick={closeShowcase} className="gallery-showcase-close absolute right-4 top-4 z-[60] rounded-full border border-white/20 bg-black/70 px-4 py-2 text-sm font-medium text-white opacity-0 transition-colors hover:bg-white/15 focus:outline-none focus-visible:ring-2 focus-visible:ring-white" aria-label="Close image showcase">
              Close ×
            </button>
            <div ref={captionRef} className="gallery-showcase-caption pointer-events-none absolute bottom-5 left-5 z-[60] text-white opacity-0">
              <h3 id="gallery-title" className="font-display text-2xl sm:text-3xl">{selected.title}</h3>
              <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-white/75">AI concept image</p>
            </div>
          </div>
        </div>,
        portalRoot
      )}
    </section>
  );
}
