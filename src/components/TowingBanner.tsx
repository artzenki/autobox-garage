"use client";

import Image from "next/image";
import { ArrowRight, MessageCircle, Phone } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { GARAGE_CONFIG } from "@/data/garage";
import { Eyebrow } from "./Eyebrow";
import { Reveal } from "./Reveal";

export function TowingBanner() {
  const { t } = useLanguage();

  return (
    <section
      id="towing"
      className="relative overflow-hidden bg-dark py-20 lg:py-28"
    >
      {/* Background Photo + Rovano Dark Overlay */}
      <Image
        src={GARAGE_CONFIG.images.towing}
        alt="Car towing and roadside recovery service in Gostivar"
        fill
        sizes="100vw"
        className="object-cover opacity-30"
      />
      <div className="pointer-events-none absolute inset-0 bg-dark/70" />

      <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left Dark Editorial Column */}
          <Reveal className="lg:col-span-6">
            <Eyebrow inverted>{t.towing.badge}</Eyebrow>
            <h2 className="mt-5 text-[40px] font-medium leading-[1.02] tracking-[-0.038em] text-white sm:text-[56px] lg:text-[64px]">
              {t.towing.title}
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-on-dark-muted">
              {t.towing.description}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={GARAGE_CONFIG.contact.phoneHref}
                className="group inline-flex h-[52px] items-center gap-2 bg-accent px-6 text-[15px] font-semibold tracking-[-0.01em] text-accent-foreground transition-all duration-200 hover:-translate-y-0.5 hover:bg-background hover:text-foreground active:bg-background active:text-foreground"
              >
                <Phone className="h-4 w-4" />
                {t.towing.primaryCta}
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:-rotate-45" />
              </a>
              <a
                href={GARAGE_CONFIG.contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex h-[52px] items-center gap-2 bg-background px-6 text-[15px] font-semibold tracking-[-0.01em] text-foreground transition-all duration-200 hover:-translate-y-0.5 hover:bg-accent hover:text-accent-foreground active:bg-accent active:text-accent-foreground"
              >
                <MessageCircle className="h-4 w-4 transition-transform duration-200 group-hover:scale-110" />
                {t.towing.secondaryCta}
              </a>
            </div>

            <div className="mt-7 inline-flex items-center gap-2.5 text-sm text-white/85">
              <span className="h-2 w-2 rounded-full bg-accent" />
              <span>
                {GARAGE_CONFIG.hours.towingAvailability} ·{" "}
                {GARAGE_CONFIG.contact.phoneDisplay}
              </span>
            </div>
          </Reveal>

          {/* Right-Aligned Crisp White Card */}
          <Reveal delayMs={100} className="lg:col-span-6">
            <div className="bg-background p-7 transition-shadow duration-300 hover:shadow-[0_16px_40px_rgba(0,0,0,0.35)] sm:p-10">
              <div className="flex flex-wrap items-center justify-between gap-4 pb-6">
                <h3 className="text-[28px] font-medium leading-tight tracking-[-0.03em] text-foreground sm:text-[34px]">
                  {t.towing.cardTitle}
                </h3>
              </div>

              <div className="divide-y divide-border border-y border-border">
                {t.towing.steps.map((step) => (
                  <div
                    key={step.number}
                    className="group grid grid-cols-1 gap-2 px-3 py-6 -mx-3 transition-colors duration-200 hover:bg-surface-muted/80 sm:grid-cols-12 sm:gap-4"
                  >
                    <span className="text-sm font-medium text-muted transition-colors duration-200 group-hover:text-accent sm:col-span-2 sm:pt-1">
                      {step.number}
                    </span>
                    <div className="sm:col-span-10">
                      <h4 className="text-[20px] font-medium leading-snug tracking-[-0.02em] text-foreground transition-colors duration-200 group-hover:text-accent">
                        {step.title}
                      </h4>
                      <p className="mt-1.5 text-[15px] leading-relaxed text-body">
                        {step.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
