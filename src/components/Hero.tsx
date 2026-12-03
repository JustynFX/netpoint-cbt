import Image from "next/image";

export function Hero() {
  return (
    <section
      id="top"
      className="hero-scene relative isolate flex min-h-[100svh] w-screen min-w-0 items-center justify-center overflow-hidden bg-[#F7F5F0] px-4 pb-16 pt-8 text-[#111111] sm:px-6 lg:px-8"
    >
      <Image
        src="/images/hero-cbt.webp"
        alt=""
        fill
        priority
        fetchPriority="high"
        loading="eager"
        sizes="100vw"
        className="pointer-events-none absolute inset-0 -z-20 scale-100 object-cover object-center opacity-95"
      />
      <div
        data-hero-overlay="sides"
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(247,245,240,0.52)_0%,rgba(247,245,240,0.22)_48%,rgba(247,245,240,0.42)_100%)]"
        aria-hidden="true"
      />
      <div
        data-hero-overlay="radial"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_46%,transparent_24%,rgba(247,245,240,0.18)_62%,rgba(247,245,240,0.88)_100%)]"
        aria-hidden="true"
      />
      <div
        data-hero-overlay="bottom"
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(0deg,rgba(247,245,240,0.94)_0%,rgba(247,245,240,0.44)_14%,transparent_38%,rgba(247,245,240,0.16)_100%)]"
        aria-hidden="true"
      />
      <div
        data-hero-overlay="glow"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_48%,rgba(229,224,216,0.35),transparent_56%)]"
        aria-hidden="true"
      />


      <h1 className="hero-headline relative z-20 -mt-4 w-full max-w-[90rem] text-center font-display text-[clamp(2.15rem,10.2vw,8.25rem)] leading-[0.82] tracking-[-0.055em] text-[#111111] sm:-mt-10 sm:text-[clamp(3rem,8.6vw,8.25rem)] sm:leading-[0.79]">
        <span className="block">REGISTER SMART.</span>
        <span className="mt-3 block italic sm:mt-5">BEAT THE RUSH.</span>
      </h1>

    </section>
  );
}
