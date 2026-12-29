"use client";

import { useState, type FormEvent } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  MessageCircle,
  Phone,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { GARAGE_CONFIG } from "@/data/garage";
import { Eyebrow } from "./Eyebrow";

export function ContactSection() {
  const { t } = useLanguage();
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;

    if (GARAGE_CONFIG.contact.formEndpoint) {
      try {
        const formData = new FormData(form);
        await fetch(GARAGE_CONFIG.contact.formEndpoint, {
          method: "POST",
          body: formData,
        });
      } catch {
        // Static fallback still shows confirmation
      }
    }

    setSubmitted(true);
    form.reset();
  };

  return (
    <section id="contact" className="bg-dark py-20 lg:py-28">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        {/* Rovano Final CTA + White Quote Form Card Split */}
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Dark CTA Column */}
          <div className="lg:col-span-7">
            <Eyebrow inverted>{t.contact.eyebrow}</Eyebrow>
            <h2 className="mt-5 text-[40px] font-medium leading-[1.02] tracking-[-0.038em] text-white sm:text-[56px] lg:text-[68px]">
              {t.contact.title}
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-on-dark-muted">
              {t.contact.subtitle}
            </p>

            {/* Primary Call + Messaging Buttons */}
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={GARAGE_CONFIG.contact.phoneHref}
                className="inline-flex h-[52px] items-center gap-2 bg-accent px-6 text-[15px] font-semibold tracking-[-0.01em] text-accent-foreground transition-colors hover:bg-accent-hover"
              >
                <Phone className="h-4 w-4" />
                {t.contact.phoneLabel}
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href={GARAGE_CONFIG.contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-[52px] items-center gap-2 bg-background px-5 text-[15px] font-semibold tracking-[-0.01em] text-foreground transition-colors hover:bg-concrete"
              >
                <MessageCircle className="h-4 w-4" />
                {t.contact.whatsappLabel}
              </a>
            </div>

            {/* Direct Phone & Facebook Meta Line */}
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-border-dark pt-6 text-sm text-white/85">
              <span className="inline-flex items-center gap-2.5">
                <span className="h-2 w-2 rounded-full bg-accent" />
                {GARAGE_CONFIG.contact.phoneDisplay}
              </span>
              <a
                href={GARAGE_CONFIG.links.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-on-dark-muted transition-colors hover:text-white"
              >
                {t.contact.facebookLabel}
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Right Crisp White Form Card (Rovano signature) */}
          <div className="bg-background p-7 sm:p-9 lg:col-span-5">
            <h3 className="text-[24px] font-medium tracking-[-0.025em] text-foreground">
              {t.contact.formTitle}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-body">
              {t.contact.formSubtitle}
            </p>

            {submitted ? (
              <div className="mt-6 border border-border bg-concrete p-6">
                <div className="inline-flex h-9 w-9 items-center justify-center bg-accent text-accent-foreground">
                  <Check className="h-4 w-4 stroke-[2.5]" />
                </div>
                <p className="mt-4 text-sm leading-relaxed text-foreground">
                  {t.contact.successMessage}
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-4 border-b border-border-strong pb-0.5 text-xs font-semibold text-foreground cursor-pointer hover:text-accent hover:border-accent"
                >
                  {t.contact.submitButton}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-3.5">
                <div>
                  <label htmlFor="contact-name" className="sr-only">
                    {t.contact.nameLabel}
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    placeholder={t.contact.namePlaceholder}
                    className="h-12 w-full bg-concrete px-4 text-sm text-foreground placeholder:text-muted focus:outline-2 focus:outline-foreground"
                  />
                </div>

                <div>
                  <label htmlFor="contact-phone" className="sr-only">
                    {t.contact.phoneFieldLabel}
                  </label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    required
                    placeholder={t.contact.phonePlaceholder}
                    className="h-12 w-full bg-concrete px-4 text-sm text-foreground placeholder:text-muted focus:outline-2 focus:outline-foreground"
                  />
                </div>

                <div>
                  <label htmlFor="contact-service" className="sr-only">
                    {t.contact.serviceLabel}
                  </label>
                  <select
                    id="contact-service"
                    name="service"
                    defaultValue=""
                    required
                    className="h-12 w-full bg-concrete px-4 text-sm text-foreground focus:outline-2 focus:outline-foreground"
                  >
                    <option value="" disabled>
                      {t.contact.servicePlaceholder}
                    </option>
                    {t.services.items.map((service) => (
                      <option key={service.id} value={service.id}>
                        {service.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="contact-message" className="sr-only">
                    {t.contact.messageLabel}
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    required
                    placeholder={t.contact.messagePlaceholder}
                    className="w-full bg-concrete p-4 text-sm text-foreground placeholder:text-muted focus:outline-2 focus:outline-foreground"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex h-[52px] w-full items-center justify-center gap-2 bg-accent px-6 text-[15px] font-semibold tracking-[-0.01em] text-accent-foreground transition-colors hover:bg-accent-hover cursor-pointer"
                >
                  {t.contact.submitButton}
                  <ArrowRight className="h-4 w-4" />
                </button>

                <p className="pt-1 text-xs text-muted">
                  {t.contact.formFootnote}
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
