"use client";

import Image from "next/image";
import type { CSSProperties } from "react";
import { Logo } from "./Logo";

type Lang = "sl" | "en" | "de";

interface HeroProps {
  lang: Lang;
  /** Full, descriptive page heading. Visually represented by the logo. */
  h1Text: string;
  requestText: string;
  viewBuildsText: string;
  limitedText: string;
}

/**
 * Headlight positions in the hero photo (fractions of photo width/height),
 * measured from /hero-cars.jpg. Delay = ignition order (BMW → Porsche → Lambo).
 */
const HEADLIGHTS: { x: number; y: number; d: number }[] = [
  { x: 0.1, y: 0.541, d: 0.45 },
  { x: 0.243, y: 0.541, d: 0.45 },
  { x: 0.72, y: 0.54, d: 0.62 },
  { x: 0.885, y: 0.54, d: 0.62 },
  { x: 0.392, y: 0.572, d: 0.8 },
  { x: 0.607, y: 0.572, d: 0.8 },
];

const delay = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;


export function Hero({
  lang,
  h1Text,
  requestText,
  viewBuildsText,
  limitedText,
}: HeroProps) {
  return (
    <section className="hero-stage relative flex min-h-[100svh] flex-col overflow-hidden bg-black">
      {/*
        Layout: three stacked zones so nothing ever sits on top of the cars.
          1. Logo zone    — between the navbar and the cars
          2. Car band     — reserved strip exactly as tall as the cars in the
                            photo; the full-width photo is anchored to it (see
                            .hero-photo in globals.css) and extends up/down
                            behind zones 1 and 3
          3. Content zone — headline, CTAs and trust line below the cars
        Intro sequence (CSS only, disabled for prefers-reduced-motion):
          studio lights up from black + slow camera settle → headlights ignite
          car by car → logo resolves from blur with an anamorphic lens flare →
          copy rises in.
      */}

      {/* Navbar legibility */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-[15] h-28 bg-gradient-to-b from-black/80 to-transparent md:h-36" />

      {/* Cinematic vignette */}
      <div className="hero-vignette pointer-events-none absolute inset-0 z-[12]" />

      {/* Film grain */}
      <div className="pointer-events-none absolute inset-0 z-[15] opacity-[0.025] hero-noise" />

      {/* 1 — Logo zone */}
      <div
        className="relative z-20 flex flex-[1_1_0%] items-center justify-center px-4 pb-1 pt-[88px] sm:pb-[clamp(16px,3svh,44px)] sm:pt-[84px] md:pt-24 hero-short-logo-zone"
      >
        <h1 className="hero-logo-wrap hero-logo-in relative inline-block">
          <span className="sr-only">{h1Text}</span>
          <Logo className="hero-logo h-auto" decorative />
          <span aria-hidden="true" className="hero-logo-flare" />
        </h1>
      </div>

      {/* 2 — Car band (reserved; nothing overlaps it) */}
      <div className="hero-car-band relative z-10 shrink-0">
        <div className="hero-photo">
          <div className="hero-photo-inner">
            <Image
              src="/hero-cars.jpg"
              alt="Črni BMW, Lamborghini in Porsche 911 v temnem studiu z LED osvetlitvijo"
              fill
              preload
              fetchPriority="high"
              quality={90}
              sizes="(min-width: 768px) 100vw, (min-width: 640px) 108vw, 375vw"
              className="object-cover"
            />
            {/* Curtain sits between photo and headlights, so the lights
                ignite out of the dark before the scene is lit. */}
            <div aria-hidden="true" className="hero-curtain" />
            {HEADLIGHTS.map((h, i) => (
              <span
                key={i}
                aria-hidden="true"
                className="hero-headlight"
                style={{ left: `${h.x * 100}%`, top: `${h.y * 100}%`, ...delay(h.d) }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* 3 — Content zone */}
      <div
        className="relative z-20 flex flex-[0.55_1_0%] flex-col items-center sm:flex-[1.3_1_0%] justify-center px-4 pb-4 pt-5 sm:pb-[clamp(18px,3.5svh,44px)] sm:pt-[clamp(22px,4.5svh,60px)] text-center md:px-6 hero-short-content-zone"
      >
        {/* Floor scrim: darkens the reflections under the copy so it pops */}
        <div aria-hidden="true" className="hero-floor-scrim pointer-events-none absolute inset-0 -z-10" />

        <div className="w-full max-w-5xl">
          {/* Services line */}
          <p
            className="hero-rise mb-4 hidden items-center sm:flex justify-center gap-3 text-[10px] font-semibold uppercase tracking-[0.24em] text-white/70 sm:tracking-[0.34em] md:mb-5 md:text-[11px] hero-hide-mid"
            style={delay(0.95)}
          >
            <span aria-hidden="true" className="hidden h-px w-8 bg-gradient-to-r from-transparent to-white/50 sm:block md:w-12" />
            <span className="whitespace-nowrap">PPF · Wrap · Tint · Detailing</span>
            <span aria-hidden="true" className="hidden h-px w-8 bg-gradient-to-l from-transparent to-white/50 sm:block md:w-12" />
          </p>

          {/* Headline */}
          <p
            className="hero-rise hero-text-pop text-balance text-[18px] font-light leading-[1.3] tracking-[0.01em] text-white sm:text-xl md:text-2xl lg:text-[28px] xl:whitespace-nowrap"
            style={delay(1.05)}
          >
            {lang === "sl"
              ? "Butični studio zaščite in preobrazbe za"
              : lang === "de"
                ? "Boutique-Studio für"
                : "Boutique automotive protection atelier for"}
            <span className="font-semibold"> BMW M</span>,
            <span className="font-semibold"> AUDI RS</span>{" "}
            {lang === "sl" ? "in" : "&"}
            <span className="font-semibold"> PORSCHE</span>.
          </p>

          {/* Sub-headline (hidden on phones and short screens) */}
          <p
            className="hero-rise hero-text-pop mx-auto mt-3 hidden max-w-xl text-sm tracking-wide text-white/75 md:block md:text-base hero-hide-short"
            style={delay(1.15)}
          >
            {lang === "sl"
              ? "Vizualizacija pred montažo. Izvedba brez kompromisov."
              : lang === "de"
                ? "Design-Vorschau vor der Montage. Präzision ohne Kompromisse."
                : "Design preview before installation. Precision-only execution."}
          </p>

          {/* CTA Buttons */}
          <div
            className="hero-rise mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row md:mt-7 md:gap-4 hero-short-mt-5"
            style={delay(1.25)}
          >
            {/* Primary */}
            <a
              href="#booking"
              className="group relative flex h-[52px] w-full items-center justify-center rounded-full border-2 border-white bg-white pl-8 pr-14 text-black shadow-[0_0_38px_rgba(255,255,255,0.22)] transition-shadow duration-300 hover:shadow-[0_0_56px_rgba(255,255,255,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-offset-2 focus-visible:ring-offset-black sm:w-[330px] md:h-[56px]"
            >
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] md:text-[12.5px] md:tracking-[0.24em]">
                {requestText}
              </span>
              <span className="absolute right-3 flex h-8 w-8 items-center justify-center rounded-full border-2 border-black/25 transition-transform duration-300 group-hover:translate-x-0.5 md:h-9 md:w-9">
                <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </span>
            </a>

            {/* Secondary */}
            <a
              href="#projects"
              className="group relative flex h-[52px] w-full items-center justify-center rounded-full border-2 border-white/40 bg-black/50 pl-8 pr-14 text-white backdrop-blur-md transition-colors duration-300 hover:border-white/70 hover:bg-black/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 sm:w-[330px] md:h-[56px]"
            >
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] md:text-[12.5px] md:tracking-[0.24em]">
                {viewBuildsText}
              </span>
              <span className="absolute right-3 flex h-8 w-8 items-center justify-center rounded-full border-2 border-white/35 transition-transform duration-300 group-hover:translate-x-0.5 md:h-9 md:w-9">
                <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </span>
            </a>
          </div>

          {/* Capacity line */}
          <div
            className="hero-rise mt-6 flex items-center justify-center gap-3 md:mt-6 md:gap-4 hero-short-mt-5"
            style={delay(1.4)}
          >
            <div className="h-px w-10 bg-gradient-to-r from-transparent to-white/40 md:w-16" />
            <p className="text-[9px] font-medium uppercase tracking-[0.28em] text-white/65 md:text-[10px] md:tracking-[0.35em]">
              {limitedText}
            </p>
            <div className="h-px w-10 bg-gradient-to-l from-transparent to-white/40 md:w-16" />
          </div>

          {/* Trust microcopy */}
          <div
            className="hero-rise mt-3 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1.5 sm:gap-x-4 md:mt-4 md:gap-x-6 hero-short-mt-3 hero-hide-short-phone"
            style={delay(1.5)}
          >
            {["BMW M / Porsche specialists", "Premium materials", "No compromises"].map((item) => (
              <span key={item} className="flex items-center gap-1 whitespace-nowrap text-[9.5px] tracking-wide text-white/75 sm:text-[10px] md:text-[11px]">
                <span className="text-white" aria-hidden="true">✓</span> {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
