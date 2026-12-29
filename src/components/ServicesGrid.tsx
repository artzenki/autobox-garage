"use client";

import Image from "next/image";
import {
  Cog,
  Cpu,
  Disc,
  Gauge,
  Target,
  Truck,
  Wind,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { GARAGE_CONFIG, type ServiceId } from "@/data/garage";
import { Eyebrow } from "./Eyebrow";

const SERVICE_ICONS: Record<ServiceId, LucideIcon> = {
  alignment: Target,
  engine: Cog,
  "brakes-suspension": Disc,
  "timing-oil": Gauge,
  dpf: Wind,
  obd: Cpu,
  electrical: Zap,
  towing: Truck,
};

export function ServicesGrid() {
  const { t } = useLanguage();

  return (
    <section id="services" className="bg-background py-20 lg:py-28">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        {/* Top 2-Column Editorial Header */}
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <Eyebrow>{t.services.eyebrow}</Eyebrow>
            <h2 className="mt-4 text-[36px] font-medium leading-[1.05] tracking-[-0.035em] text-foreground sm:text-[48px] lg:text-[56px]">
              {t.services.title}
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-base leading-relaxed text-body">
              {t.services.subtitle}
            </p>
            <a
              href="#contact"
              className="mt-4 inline-block border-b border-border-strong pb-1 text-[15px] font-semibold tracking-[-0.01em] text-foreground transition-colors hover:border-accent hover:text-accent"
            >
              {t.services.viewContactLink}
            </a>
          </div>
        </div>

        {/* Rovano Asymmetric 2-Photo Strip (66% / 33%) */}
        <div className="mt-12 grid grid-cols-1 gap-4 lg:grid-cols-12">
          <div className="relative h-[260px] w-full overflow-hidden bg-surface-muted sm:h-[360px] lg:col-span-8 lg:h-[420px]">
            <Image
              src={GARAGE_CONFIG.images.workshop}
              alt="Mechanical service bay at Autobox Garage"
              fill
              sizes="(max-width: 1024px) 100vw, 66vw"
              className="object-cover"
            />
          </div>
          <div className="relative h-[260px] w-full overflow-hidden bg-surface-muted sm:h-[360px] lg:col-span-4 lg:h-[420px]">
            <Image
              src={GARAGE_CONFIG.images.diagnostics}
              alt="Computerized OBD automotive diagnostics"
              fill
              sizes="(max-width: 1024px) 100vw, 33vw"
              className="object-cover"
            />
          </div>
        </div>

        {/* 8-Service Editorial Grid with Rovano Hairline Rules */}
        <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {t.services.items.map((service) => {
            const Icon = SERVICE_ICONS[service.id];
            const isFeatured = Boolean(service.featured);

            return (
              <article
                key={service.id}
                className={`group relative flex flex-col justify-between border-t border-border pt-6 transition-colors before:pointer-events-none before:absolute before:inset-x-0 before:-top-px before:h-[2px] before:bg-border-strong before:transition-opacity before:duration-200 ${
                  isFeatured
                    ? "before:opacity-100"
                    : "before:opacity-0 hover:before:opacity-100"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <Icon
                      className={`h-5 w-5 transition-colors duration-200 ${
                        isFeatured
                          ? "text-accent"
                          : "text-foreground group-hover:text-accent"
                      }`}
                    />
                    {service.tag && (
                      <span className="text-xs font-semibold tracking-[-0.01em] text-accent">
                        {service.tag}
                      </span>
                    )}
                  </div>
                  <h3 className="mt-4 text-[20px] font-medium leading-[1.25] tracking-[-0.02em] text-foreground transition-colors duration-200 group-hover:text-foreground">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-body">
                    {service.shortDescription}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
