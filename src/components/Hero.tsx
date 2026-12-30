"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowRight, Truck } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { GARAGE_CONFIG } from "@/data/garage";
import { Eyebrow } from "./Eyebrow";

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
        <div className="max-w-4xl">
          <Eyebrow>{t.hero.badge}</Eyebrow>
          <h1 className="mt-5 text-[44px] font-medium leading-[0.98] tracking-[-0.04em] text-foreground sm:text-[64px] lg:text-[84px] xl:text-[96px]">
            {t.hero.headline}
          </h1>
        </div>

        {/* Center Crossfade Slider Showcase: Towing / 3D Tire Alignment / Mechanic Work */}
        <div
          className="relative mx-auto mt-4 w-full max-w-[1080px] sm:mt-6"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div className="relative aspect-[16/9] w-full overflow-hidden bg-concrete">
            {slides.map((slide, index) => {
              const isActive = index === activeIndex;
              const isCutout = slide.id === "towing";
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
                    className={isCutout ? "object-contain" : "object-cover"}
                  />
                  {!isCutout && (
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-black/10" />
                  )}
                </div>
              );
            })}

            {/* Top-left White Floating Status Badge (kept identical across slides) */}
            <div className="absolute top-[16%] left-[4%] z-20 inline-flex items-center gap-2.5 bg-background px-3.5 py-2 shadow-[0_8px_24px_rgba(15,16,17,0.1)] sm:top-[20%] sm:left-[12%] sm:px-4 sm:py-2.5">
              <span className="h-2 w-2 rounded-full bg-accent" />
              <span className="text-[11px] font-medium tracking-[-0.01em] text-foreground sm:text-sm">
                {t.hero.floatingLiveBadge}
              </span>
            </div>

            {/* Bottom-right Accent Chip (kept identical across slides) */}
            <a
              href="#towing"
              className="absolute right-[4%] bottom-[12%] z-20 inline-flex items-center gap-2 bg-accent px-3.5 py-2 text-[11px] font-medium tracking-[-0.01em] text-accent-foreground transition-colors hover:bg-accent-hover sm:right-[6%] sm:bottom-[16%] sm:px-4 sm:py-2.5 sm:text-sm"
            >
              {t.hero.floatingSkyChip}
            </a>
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
                  className="group flex flex-col gap-2 text-left cursor-pointer focus:outline-none"
                >
                  <span
                    className={`block h-[2px] w-full transition-colors duration-300 ${
                      isActive
                        ? "bg-accent"
                        : "bg-border group-hover:bg-foreground/40"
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

        {/* Bottom Left -> Right Text, CTAs & KPI Strip */}
        <div className="mt-6 border-t border-border pt-8 lg:mt-8 lg:pt-10">
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left: Subheadline + Dual Action Buttons */}
            <div className="lg:col-span-5">
              <p className="text-base leading-[1.5] tracking-[-0.015em] text-body sm:text-[19px]">
                {t.hero.subheadline}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={GARAGE_CONFIG.contact.phoneHref}
                  className="inline-flex h-[52px] flex-1 items-center justify-center gap-2 bg-accent px-5 text-[15px] font-semibold tracking-[-0.01em] text-accent-foreground transition-colors hover:bg-accent-hover sm:flex-none"
                >
                  {t.hero.primaryCta}
                  <ArrowRight className="h-4 w-4 shrink-0" />
                </a>
                <a
                  href={GARAGE_CONFIG.links.googleMaps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-[52px] flex-1 items-center justify-center gap-2 border border-border-strong bg-transparent px-5 text-[15px] font-semibold tracking-[-0.01em] text-foreground transition-colors hover:bg-foreground hover:text-background sm:flex-none"
                >
                  {t.hero.secondaryCta}
                  <ArrowRight className="h-4 w-4 shrink-0" />
                </a>
              </div>
            </div>

            {/* Right: Left -> Right 4-Column KPI Row + Towing Quick Strip */}
            <div className="flex flex-col justify-between gap-6 lg:col-span-7">
              <div className="grid grid-cols-2 gap-x-6 gap-y-6 sm:grid-cols-4">
                {t.hero.kpis.map((kpi) => (
                  <div
                    key={kpi.value}
                    className="border-l border-border pl-4 first:border-l-0 first:pl-0 sm:first:border-l sm:first:pl-4"
                  >
                    <span className="block text-[22px] font-medium leading-tight tracking-[-0.03em] text-foreground sm:text-[26px]">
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
                className="group inline-flex items-center justify-between gap-4 border-t border-border pt-5 transition-opacity hover:opacity-85"
              >
                <div className="flex items-center gap-3.5">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center bg-accent text-accent-foreground transition-colors group-hover:bg-accent-hover">
                    <Truck className="h-5 w-5" />
                  </span>
                  <div>
                    <span className="block text-[15px] font-semibold tracking-[-0.01em] text-foreground group-hover:text-accent">
                      {t.hero.towingQuickTitle}
                    </span>
                    <span className="block text-xs text-muted">
                      {t.hero.towingQuickSubtitle}
                    </span>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-foreground transition-transform group-hover:translate-x-1 group-hover:text-accent" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
