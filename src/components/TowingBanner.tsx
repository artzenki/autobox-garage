"use client";

import Image from "next/image";
import { ArrowRight, MessageCircle, Phone } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { GARAGE_CONFIG } from "@/data/garage";
import { Eyebrow } from "./Eyebrow";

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
          <div className="lg:col-span-6">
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
                className="inline-flex h-[52px] items-center gap-2 bg-accent px-6 text-[15px] font-semibold tracking-[-0.01em] text-accent-foreground transition-colors hover:bg-accent-hover"
              >
                <Phone className="h-4 w-4" />
                {t.towing.primaryCta}
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href={GARAGE_CONFIG.contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-[52px] items-center gap-2 bg-background px-6 text-[15px] font-semibold tracking-[-0.01em] text-foreground transition-colors hover:bg-concrete"
              >
                <MessageCircle className="h-4 w-4" />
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
          </div>

          {/* Right-Aligned Crisp White Card (Rovano "How a Visit Works" pattern) */}
          <div className="bg-background p-7 sm:p-10 lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-6">
              <h3 className="text-[28px] font-medium leading-tight tracking-[-0.03em] text-foreground sm:text-[34px]">
                {t.towing.cardTitle}
              </h3>
            </div>

            <div className="divide-y divide-border border-y border-border">
              {t.towing.steps.map((step) => (
                <div
                  key={step.number}
                  className="grid grid-cols-1 gap-2 py-6 sm:grid-cols-12 sm:gap-4"
                >
                  <span className="text-sm font-medium text-muted sm:col-span-2 sm:pt-1">
                    {step.number}
                  </span>
                  <div className="sm:col-span-10">
                    <h4 className="text-[20px] font-medium leading-snug tracking-[-0.02em] text-foreground">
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
        </div>
      </div>
    </section>
  );
}
