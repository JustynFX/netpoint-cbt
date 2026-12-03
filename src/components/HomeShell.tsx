"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { Gallery } from "@/components/Gallery";
import { JambChecklist } from "@/components/JambChecklist";
import { HoursLocation } from "@/components/HoursLocation";
import { Footer } from "@/components/Footer";
import { EnquiryModal } from "@/components/EnquiryModal";
import { SERVICE_CATEGORIES, type ServiceCategory } from "@/lib/constants";

export function HomeShell() {
  const [modalOpen, setModalOpen] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [selectedService, setSelectedService] = useState<ServiceCategory>(
    SERVICE_CATEGORIES[0]
  );
  const appRootRef = useRef<HTMLDivElement>(null);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const savedTheme = window.localStorage.getItem("netpoint-theme-v2");
    if (savedTheme === "light" || savedTheme === "dark") {
      setTheme(savedTheme);
      return;
    }
    setTheme(window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  }, []);

  useEffect(() => {
    document.body.classList.toggle("enquiry-modal-open", modalOpen);
    if (modalOpen) lenisRef.current?.stop();
    else lenisRef.current?.start();
    return () => document.body.classList.remove("enquiry-modal-open");
  }, [modalOpen]);

  useEffect(() => {
    const handleLenisControl = (event: Event) => {
      const action = (event as CustomEvent<"start" | "stop">).detail;
      if (action === "stop") lenisRef.current?.stop();
      else if (!modalOpen) lenisRef.current?.start();
    };
    window.addEventListener("netpoint:lenis-control", handleLenisControl);
    return () => window.removeEventListener("netpoint:lenis-control", handleLenisControl);
  }, [modalOpen]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    gsap.ticker.lagSmoothing(0);
    ScrollTrigger.config({
      autoRefreshEvents: "visibilitychange,DOMContentLoaded,resize",
    });
    const media = gsap.matchMedia();
    const root = appRootRef.current;
    if (!root) return;

    const context = gsap.context(() => {
      media.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const lenis = new Lenis({ smoothWheel: true, lerp: 0.08, autoRaf: false });
        lenisRef.current = lenis;
        let lenisFrame = 0;
        const raf = (time: number) => {
          lenisFrame = 0;
          if (lenis.isStopped) return;
          lenis.raf(time);
          if (lenis.isScrolling === "smooth") {
            lenisFrame = window.requestAnimationFrame(raf);
          }
        };
        const startLenisFrame = () => {
          if (!lenisFrame && !lenis.isStopped) {
            lenisFrame = window.requestAnimationFrame(raf);
          }
        };
        const updateScrollTrigger = () => ScrollTrigger.update();
        lenis.on("virtual-scroll", startLenisFrame);
        lenis.on("scroll", updateScrollTrigger);
        return () => {
          lenis.off("virtual-scroll", startLenisFrame);
          lenis.off("scroll", updateScrollTrigger);
          if (lenisFrame) window.cancelAnimationFrame(lenisFrame);
          lenis.destroy();
          lenisRef.current = null;
        };
      });

      media.add("(prefers-reduced-motion: no-preference)", () => {
        root.querySelectorAll<HTMLElement>("h1, h2, h3, h4, h5, h6, article, .reveal-card").forEach((element) => {
          if (element.classList.contains("hero-headline")) return;
          if (element.closest(".service-desktop-stage")) return;
          if (window.matchMedia("(min-width: 1024px)").matches && element.closest(".service-mobile-list")) return;
          gsap.fromTo(
            element,
            { autoAlpha: 0, y: 24 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.8,
              ease: "power2.out",
              scrollTrigger: { trigger: element, start: "top 86%", once: true },
            }
          );
        });
      });

    }, root);

    let refreshFrame = 0;
    const refreshAfterInitialLoad = () => {
      if (refreshFrame) return;
      refreshFrame = window.requestAnimationFrame(() => {
        refreshFrame = 0;
        ScrollTrigger.refresh();
      });
    };
    if (document.readyState === "complete") refreshAfterInitialLoad();
    else window.addEventListener("load", refreshAfterInitialLoad, { once: true });

    const magneticTargets = Array.from(
      root.querySelectorAll<HTMLElement>(".magnetic-button")
    );
    const moveMagnet = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const button = event.currentTarget as HTMLElement;
      const bounds = button.getBoundingClientRect();
      const x = Math.max(-4, Math.min(4, (event.clientX - bounds.left - bounds.width / 2) * 0.08));
      const y = Math.max(-4, Math.min(4, (event.clientY - bounds.top - bounds.height / 2) * 0.08));
      button.style.setProperty("--magnetic-x", `${x}px`);
      button.style.setProperty("--magnetic-y", `${y}px`);
    };
    const resetMagnet = (event: PointerEvent) => {
      const button = event.currentTarget as HTMLElement;
      button.style.setProperty("--magnetic-x", "0px");
      button.style.setProperty("--magnetic-y", "0px");
    };
    magneticTargets.forEach((button) => {
      button.addEventListener("pointermove", moveMagnet);
      button.addEventListener("pointerleave", resetMagnet);
      button.addEventListener("pointerup", resetMagnet);
    });

    return () => {
      media.revert();
      context.revert();
      window.removeEventListener("load", refreshAfterInitialLoad);
      if (refreshFrame) window.cancelAnimationFrame(refreshFrame);
      magneticTargets.forEach((button) => {
        button.removeEventListener("pointermove", moveMagnet);
        button.removeEventListener("pointerleave", resetMagnet);
        button.removeEventListener("pointerup", resetMagnet);
      });
    };
  }, []);

  const openEnquiry = (service?: ServiceCategory) => {
    if (service) {
      setSelectedService(service);
    }
    setModalOpen(true);
  };

  const toggleTheme = () => {
    const nextTheme = theme === "light" ? "dark" : "light";
    setTheme(nextTheme);
    window.localStorage.setItem("netpoint-theme-v2", nextTheme);
  };

  return (
    <div
      ref={appRootRef}
      data-theme={theme}
      className="app-theme-root flex min-h-screen min-w-0 flex-col overflow-x-clip"
    >
      <Navbar
        onOpenEnquiry={() => openEnquiry()}
        theme={theme}
        onToggleTheme={toggleTheme}
      />
      <main className="min-w-0 flex-1">
        <Hero />
        <Services onSelectService={(service) => openEnquiry(service)} />
        <JambChecklist onOpenEnquiry={(service) => openEnquiry(service)} />
        <Gallery theme={theme} />
        <HoursLocation onOpenEnquiry={() => openEnquiry()} />
      </main>
      <Footer onOpenEnquiry={() => openEnquiry()} />
      <EnquiryModal
        isOpen={modalOpen}
        initialService={selectedService}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
}
