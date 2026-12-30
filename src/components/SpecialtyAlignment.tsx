"use client";

import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { GARAGE_CONFIG } from "@/data/garage";
import { Eyebrow } from "./Eyebrow";
import { Reveal } from "./Reveal";

export function SpecialtyAlignment() {
  const { t } = useLanguage();

  return (
    <section id="alignment" className="bg-concrete py-20 lg:py-28">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        {/* Top Asymmetric Split */}
        <Reveal>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col justify-between lg:col-span-4">
              <Eyebrow>{t.alignment.eyebrow}</Eyebrow>

              <div className="group mt-8 border-t border-border pt-6 transition-colors duration-200 hover:border-accent lg:mt-16">
                <p className="text-[56px] font-medium leading-none tracking-[-0.04em] text-accent transition-transform duration-200 group-hover:translate-x-1 sm:text-[68px]">
                  {t.alignment.precisionStat}
                </p>
                <p className="mt-2 text-sm font-medium text-foreground">
                  {t.alignment.precisionLabel}
                </p>
                <span className="mt-4 inline-block bg-accent px-3.5 py-1.5 text-xs font-semibold tracking-[-0.01em] text-accent-foreground transition-colors duration-200 group-hover:bg-accent-hover">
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
                  className="group inline-flex h-[52px] items-center gap-2 bg-accent px-6 text-[15px] font-semibold tracking-[-0.01em] text-accent-foreground transition-all duration-200 hover:-translate-y-0.5 hover:bg-foreground hover:text-background active:bg-foreground active:text-background"
                >
                  {t.alignment.cta}
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:-rotate-45" />
                </a>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Bottom 2-Part Editorial Showcase: Sharp Photo + 4 Numbered Feature Tiles */}
        <div className="mt-14 grid grid-cols-1 gap-8 lg:mt-16 lg:grid-cols-12 lg:gap-12">
          <Reveal delayMs={60} className="lg:col-span-5">
            <div className="group relative h-full min-h-[280px] w-full overflow-hidden bg-surface-muted sm:min-h-[380px]">
              <Image
                src={GARAGE_CONFIG.images.alignment}
                alt="Hunter Engineering 3D Laser Tire Alignment at Autobox Garage"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
              <div className="absolute bottom-4 left-4 bg-background px-4 py-2.5 shadow-[0_8px_24px_rgba(15,16,17,0.12)] transition-transform duration-200 group-hover:-translate-y-0.5">
                <span className="text-xs font-semibold text-foreground">
                  {GARAGE_CONFIG.alignmentHighlight.partner} ·{" "}
                  <span className="text-accent">
                    {GARAGE_CONFIG.alignmentHighlight.precision}
                  </span>
                </span>
              </div>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7">
            {t.alignment.highlights.map((item, index) => (
              <Reveal key={item.number} delayMs={80 + index * 60}>
                <div className="group flex h-full flex-col justify-between border border-border bg-background p-6 transition-all duration-200 hover:-translate-y-1 hover:border-border-strong hover:shadow-[0_12px_28px_rgba(15,16,17,0.08)]">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-9 w-9 items-center justify-center bg-accent text-accent-foreground transition-transform duration-200 group-hover:scale-105 group-hover:bg-accent-hover">
                        <Check className="h-4 w-4 stroke-[2.5]" />
                      </span>
                      <span className="text-sm font-medium text-muted transition-colors duration-200 group-hover:text-accent">
                        {item.number}
                      </span>
                    </div>
                    <h3 className="mt-5 text-[20px] font-medium leading-snug tracking-[-0.02em] text-foreground transition-colors duration-200 group-hover:text-accent">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-body">
                      {item.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
