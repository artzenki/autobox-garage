"use client";

import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { GARAGE_CONFIG } from "@/data/garage";
import { Eyebrow } from "./Eyebrow";

export function SpecialtyAlignment() {
  const { t } = useLanguage();

  return (
    <section id="alignment" className="bg-concrete py-20 lg:py-28">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        {/* Top Asymmetric Split (mirrors Rovano "Why Go Mobile") */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-between lg:col-span-4">
            <Eyebrow>{t.alignment.eyebrow}</Eyebrow>

            <div className="mt-8 border-t border-border pt-6 lg:mt-16">
              <p className="text-[56px] font-medium leading-none tracking-[-0.04em] text-accent sm:text-[68px]">
                {t.alignment.precisionStat}
              </p>
              <p className="mt-2 text-sm font-medium text-foreground">
                {t.alignment.precisionLabel}
              </p>
              <span className="mt-4 inline-block bg-accent px-3.5 py-1.5 text-xs font-semibold tracking-[-0.01em] text-accent-foreground">
                {t.alignment.partnerBadge}
              </span>
            </div>
          </div>

          <div className="lg:col-span-8">
            <h2 className="text-[38px] font-medium leading-[1.02] tracking-[-0.038em] text-foreground sm:text-[56px] lg:text-[68px]">
              {t.alignment.title}
            </h2>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-body">
              {t.alignment.description}
            </p>
            <div className="mt-7">
              <a
                href="#contact"
                className="inline-flex h-[52px] items-center gap-2 bg-accent px-6 text-[15px] font-semibold tracking-[-0.01em] text-accent-foreground transition-colors hover:bg-accent-hover"
              >
                {t.alignment.cta}
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom 2-Part Editorial Showcase: Sharp Photo + 4 Numbered Feature Tiles */}
        <div className="mt-14 grid grid-cols-1 gap-8 lg:mt-16 lg:grid-cols-12 lg:gap-12">
          <div className="relative min-h-[280px] w-full overflow-hidden bg-surface-muted sm:min-h-[380px] lg:col-span-5">
            <Image
              src={GARAGE_CONFIG.images.alignment}
              alt="Hunter Engineering 3D Laser Tire Alignment at Autobox Garage"
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover"
            />
            <div className="absolute bottom-4 left-4 bg-background px-4 py-2.5 shadow-[0_8px_24px_rgba(15,16,17,0.12)]">
              <span className="text-xs font-semibold text-foreground">
                {GARAGE_CONFIG.alignmentHighlight.partner} ·{" "}
                <span className="text-accent">
                  {GARAGE_CONFIG.alignmentHighlight.precision}
                </span>
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7">
            {t.alignment.highlights.map((item) => (
              <div
                key={item.number}
                className="flex flex-col justify-between border border-border bg-background p-6"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-9 w-9 items-center justify-center bg-accent text-accent-foreground">
                      <Check className="h-4 w-4 stroke-[2.5]" />
                    </span>
                    <span className="text-sm font-medium text-muted">
                      {item.number}
                    </span>
                  </div>
                  <h3 className="mt-5 text-[20px] font-medium leading-snug tracking-[-0.02em] text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-body">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
