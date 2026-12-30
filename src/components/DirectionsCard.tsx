"use client";

import { useState } from "react";
import {
  AlertCircle,
  ArrowRight,
  Check,
  Copy,
  MapPin,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { GARAGE_CONFIG } from "@/data/garage";
import { Eyebrow } from "./Eyebrow";
import { Reveal } from "./Reveal";

export function DirectionsCard() {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(GARAGE_CONFIG.address.full);
      setCopied(true);
      setTimeout(() => setCopied(false), 2600);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = GARAGE_CONFIG.address.full;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2600);
    }
  };

  const hoursRows = [
    {
      label: t.directions.weekdaysLabel,
      value: GARAGE_CONFIG.hours.weekdays,
    },
    {
      label: t.directions.saturdayLabel,
      value: GARAGE_CONFIG.hours.saturday,
    },
    {
      label: t.directions.sundayLabel,
      value: t.directions.closedLabel,
    },
  ];

  return (
    <section id="directions" className="bg-background py-20 lg:py-28">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Address + Copy Button + Google Maps CTA (NO iframe) */}
          <Reveal className="lg:col-span-5">
            <Eyebrow>{t.directions.eyebrow}</Eyebrow>
            <h2 className="mt-4 text-[36px] font-medium leading-[1.05] tracking-[-0.035em] text-foreground sm:text-[48px] lg:text-[54px]">
              {t.directions.title}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-body">
              {t.directions.subtitle}
            </p>

            {/* Address Box */}
            <div className="mt-8 border border-border bg-concrete p-6 transition-all duration-200 hover:border-border-strong hover:shadow-[0_12px_28px_rgba(15,16,17,0.06)]">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                <div>
                  <span className="block text-xs font-semibold uppercase tracking-[0.08em] text-muted">
                    {t.directions.addressLabel}
                  </span>
                  <p className="mt-1 text-xl font-medium tracking-[-0.02em] text-foreground">
                    {GARAGE_CONFIG.address.street}, {GARAGE_CONFIG.address.city}
                  </p>
                  <p className="text-sm text-body">
                    {GARAGE_CONFIG.address.country}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={handleCopyAddress}
                  className="inline-flex h-12 flex-1 items-center justify-center gap-2 border border-border-strong bg-background px-4 text-sm font-semibold text-foreground transition-all duration-200 hover:-translate-y-0.5 hover:border-accent hover:bg-accent hover:text-accent-foreground active:border-accent active:bg-accent active:text-accent-foreground cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4" />
                      {t.directions.addressCopied}
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      {t.directions.copyAddress}
                    </>
                  )}
                </button>

                <a
                  href={GARAGE_CONFIG.links.googleMaps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex h-12 flex-1 items-center justify-center gap-2 bg-accent px-4 text-sm font-semibold text-accent-foreground transition-all duration-200 hover:-translate-y-0.5 hover:bg-foreground hover:text-background active:bg-foreground active:text-background"
                >
                  {t.directions.getDirections}
                  <ArrowRight className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:-rotate-45" />
                </a>
              </div>
            </div>
          </Reveal>

          {/* Right Column: Hairline-Divided Working Hours + Vehicles Serviced */}
          <Reveal delayMs={100} className="flex flex-col justify-between lg:col-span-7">
            <div>
              <span className="block text-xs font-semibold uppercase tracking-[0.08em] text-muted">
                {t.directions.hoursLabel}
              </span>
              <div className="mt-4 divide-y divide-border border-y border-border">
                {hoursRows.map((row) => (
                  <div
                    key={row.label}
                    className="group flex items-baseline justify-between gap-4 px-3 py-5 -mx-3 transition-colors duration-200 hover:bg-surface-muted/80"
                  >
                    <span className="text-[19px] font-medium tracking-[-0.02em] text-foreground transition-colors duration-200 group-hover:text-accent sm:text-[22px]">
                      {row.label}
                    </span>
                    <span className="text-[22px] font-medium tracking-[-0.025em] text-foreground sm:text-[26px]">
                      {row.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Vehicles Serviced & Explicit Exclusion */}
            <div className="mt-10">
              <h3 className="text-[20px] font-medium tracking-[-0.02em] text-foreground">
                {t.directions.vehiclesLabel}
              </h3>

              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {t.directions.vehicleChips.map((chip) => (
                  <div
                    key={chip}
                    className="group flex items-center gap-2.5 border border-transparent bg-concrete px-4 py-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-border-strong hover:bg-background"
                  >
                    <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center bg-accent text-accent-foreground transition-transform duration-200 group-hover:scale-105 group-hover:bg-accent-hover">
                      <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                    </span>
                    <span className="text-sm font-medium text-foreground">
                      {chip}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-4 flex items-start gap-3 border border-border bg-surface-muted p-4 transition-colors duration-200 hover:border-border-strong">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <p className="text-sm text-body">
                  <strong className="font-semibold text-foreground">
                    {t.directions.vehiclesExcludedTitle}:
                  </strong>{" "}
                  {t.directions.vehiclesExcluded}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Lightweight Toast Feedback on Copy */}
      {copied && (
        <div
          role="status"
          aria-live="polite"
          className="fixed right-5 bottom-20 z-50 flex items-center gap-2.5 bg-dark px-5 py-3 text-sm font-medium text-white shadow-[0_8px_24px_rgba(15,16,17,0.22)] md:bottom-6"
        >
          <Check className="h-4 w-4 text-accent" />
          <span>{t.directions.addressCopied}</span>
        </div>
      )}
    </section>
  );
}
