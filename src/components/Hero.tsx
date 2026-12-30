"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowRight, Truck } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { GARAGE_CONFIG } from "@/data/garage";
import { Eyebrow } from "./Eyebrow";
import { Reveal } from "./Reveal";

const SLIDE_IMAGES = {
  towing: GARAGE_CONFIG.images.hero,
  alignment: GARAGE_CONFIG.images.heroAlignment,
  mechanic: GARAGE_CONFIG.images.heroMechanic,
} as const;

const SLIDE_INTERVAL_MS = 5000;

export function Hero() {
  const { t } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const slides = t.hero.slides;

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, SLIDE_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [isPaused, slides.length]);

  return (
    <section className="bg-concrete pt-10 pb-14 sm:pt-14 lg:pt-16 lg:pb-16">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        {/* Top Header Block: Eyebrow + Massive Display Headline */}
        <Reveal className="max-w-4xl">
          <Eyebrow>{t.hero.badge}</Eyebrow>
          <h1 className="mt-5 text-[44px] font-medium leading-[0.98] tracking-[-0.04em] text-foreground sm:text-[64px] lg:text-[84px] xl:text-[96px]">
            {t.hero.headline}
          </h1>
        </Reveal>

        {/* Center Crossfade Slider Showcase: 3D Alignment / Mechanic Work / Car Towing */}
        <Reveal delayMs={80}>
          <div
            className="relative mx-auto mt-4 w-full max-w-[1080px] sm:mt-6"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-concrete">
              {slides.map((slide, index) => {
                const isActive = index === activeIndex;
                return (
                  <div
                    key={slide.id}
                    aria-hidden={!isActive}
                    className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                      isActive
                        ? "z-10 opacity-100"
                        : "pointer-events-none z-0 opacity-0"
                    }`}
                  >
                    <Image
                      src={SLIDE_IMAGES[slide.id]}
                      alt={slide.alt}
                      fill
                      priority={index === 0}
                      sizes="(max-width: 1280px) 100vw, 1080px"
                      className="object-contain"
                    />

                    {/* Top-left White Floating Status Badge (per slide) */}
                    <div className="absolute top-[16%] left-[4%] z-20 inline-flex items-center gap-2.5 bg-background px-3.5 py-2 shadow-[0_8px_24px_rgba(15,16,17,0.1)] transition-transform duration-200 hover:-translate-y-0.5 sm:top-[20%] sm:left-[12%] sm:px-4 sm:py-2.5">
                      <span className="h-2 w-2 rounded-full bg-accent" />
                      <span className="text-[11px] font-medium tracking-[-0.01em] text-foreground sm:text-sm">
                        {slide.topBadge}
                      </span>
                    </div>

                    {/* Bottom-right Accent Chip (per slide) */}
                    <a
                      href={slide.href}
                      tabIndex={isActive ? 0 : -1}
                      className="absolute right-[4%] bottom-[12%] z-20 inline-flex items-center gap-2 bg-accent px-3.5 py-2 text-[11px] font-medium tracking-[-0.01em] text-accent-foreground transition-all duration-200 hover:-translate-y-0.5 hover:bg-foreground hover:text-background active:bg-foreground active:text-background sm:right-[6%] sm:bottom-[16%] sm:px-4 sm:py-2.5 sm:text-sm"
                    >
                      {slide.bottomBadge}
                    </a>
                  </div>
                );
              })}
            </div>

            {/* Minimal Rovano-style Slide Selector Bar */}
            <div
              className="mt-4 grid grid-cols-3 gap-3"
              role="tablist"
              aria-label="Hero showcase slides"
            >
              {slides.map((slide, index) => {
                const isActive = index === activeIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveIndex(index)}
                    className="group flex flex-col gap-2 py-1 text-left transition-transform duration-150 hover:-translate-y-0.5 cursor-pointer focus:outline-none"
                  >
                    <span
                      className={`block h-[2px] w-full transition-colors duration-300 ${
                        isActive
                          ? "bg-accent"
                          : "bg-border group-hover:bg-foreground"
                      }`}
                    />
                    <span
                      className={`text-xs font-medium tracking-[-0.01em] transition-colors sm:text-sm ${
                        isActive
                          ? "text-foreground"
                          : "text-muted group-hover:text-foreground"
                      }`}
                    >
                      0{index + 1}. {slide.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Bottom Left -> Right Text, CTAs & KPI Strip */}
        <Reveal delayMs={140} className="mt-6 border-t border-border pt-8 lg:mt-8 lg:pt-10">
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left: Subheadline + Dual Action Buttons */}
            <div className="lg:col-span-5">
              <p className="text-base leading-[1.5] tracking-[-0.015em] text-body sm:text-[19px]">
                {t.hero.subheadline}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={GARAGE_CONFIG.contact.phoneHref}
                  className="group inline-flex h-[52px] flex-1 items-center justify-center gap-2 bg-accent px-5 text-[15px] font-semibold tracking-[-0.01em] text-accent-foreground transition-all duration-200 hover:-translate-y-0.5 hover:bg-foreground hover:text-background active:bg-foreground active:text-background sm:flex-none"
                >
                  {t.hero.primaryCta}
                  <ArrowRight className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:-rotate-45" />
                </a>
                <a
                  href={GARAGE_CONFIG.links.googleMaps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex h-[52px] flex-1 items-center justify-center gap-2 border border-border-strong bg-background px-5 text-[15px] font-semibold tracking-[-0.01em] text-foreground transition-all duration-200 hover:-translate-y-0.5 hover:border-accent hover:bg-accent hover:text-accent-foreground active:border-accent active:bg-accent active:text-accent-foreground sm:flex-none"
                >
                  {t.hero.secondaryCta}
                  <ArrowRight className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:-rotate-45" />
                </a>
              </div>
            </div>

            {/* Right: Left -> Right 4-Column KPI Row + Towing Quick Strip */}
            <div className="flex flex-col justify-between gap-6 lg:col-span-7">
              <div className="grid grid-cols-2 gap-x-4 gap-y-4 sm:grid-cols-4">
                {t.hero.kpis.map((kpi) => (
                  <div
                    key={kpi.value}
                    className="group border-l border-border py-1.5 pl-4 transition-all duration-200 first:border-l-0 first:pl-0 hover:border-accent hover:bg-background/70 sm:first:border-l sm:first:pl-4"
                  >
                    <span className="block text-[22px] font-medium leading-tight tracking-[-0.03em] text-foreground transition-colors duration-200 group-hover:text-accent sm:text-[26px]">
                      {kpi.value}
                    </span>
                    <span className="mt-1.5 block text-xs leading-snug text-muted">
                      {kpi.label}
                    </span>
                  </div>
                ))}
              </div>

              <a
                href="#towing"
                className="group inline-flex items-center justify-between gap-4 border-t border-border px-2 pt-5 pb-2 -mx-2 transition-colors duration-200 hover:bg-background/60"
              >
                <div className="flex items-center gap-3.5">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center bg-accent text-accent-foreground transition-transform duration-200 group-hover:scale-105 group-hover:bg-accent-hover">
                    <Truck className="h-5 w-5" />
                  </span>
                  <div>
                    <span className="block text-[15px] font-semibold tracking-[-0.01em] text-foreground transition-colors group-hover:text-accent">
                      {t.hero.towingQuickTitle}
                    </span>
                    <span className="block text-xs text-muted">
                      {t.hero.towingQuickSubtitle}
                    </span>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-foreground transition-transform duration-200 group-hover:-rotate-45 group-hover:text-accent" />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
