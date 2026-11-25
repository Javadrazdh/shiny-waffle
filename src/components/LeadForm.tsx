"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { CheckIcon } from "./icons";
import { siteConfig } from "@/config/site";

type FormType = "contact" | "owner" | "buyer" | "search" | "collaboration";

type FieldKind = "text" | "tel" | "email" | "number" | "textarea" | "select";

interface FieldDef {
  name: string;
  labelKey: string;
  kind: FieldKind;
  required?: boolean;
  optionsKey?: string;
}

const fieldsByType: Record<FormType, FieldDef[]> = {
  contact: [
    { name: "name", labelKey: "name", kind: "text", required: true },
    { name: "phone", labelKey: "phone", kind: "tel", required: true },
    { name: "email", labelKey: "email", kind: "email" },
    { name: "message", labelKey: "message", kind: "textarea", required: true },
  ],
  owner: [
    { name: "name", labelKey: "name", kind: "text", required: true },
    { name: "phone", labelKey: "phone", kind: "tel", required: true },
    { name: "propertyType", labelKey: "propertyType", kind: "select", required: true, optionsKey: "owners.types" },
    { name: "cityRegion", labelKey: "cityRegion", kind: "text", required: true },
    { name: "area", labelKey: "area", kind: "number" },
    { name: "askingPrice", labelKey: "askingPrice", kind: "text" },
    { name: "deedStatus", labelKey: "deedStatus", kind: "text" },
    { name: "collaborationType", labelKey: "collaborationType", kind: "select", optionsKey: "form.collaborationOptions" },
    { name: "description", labelKey: "description", kind: "textarea" },
  ],
  buyer: [
    { name: "name", labelKey: "name", kind: "text", required: true },
    { name: "phone", labelKey: "phone", kind: "tel", required: true },
    { name: "propertyType", labelKey: "propertyType", kind: "select", required: true, optionsKey: "owners.types" },
    { name: "cityRegion", labelKey: "cityRegion", kind: "text", required: true },
    { name: "budget", labelKey: "budget", kind: "text" },
    { name: "purpose", labelKey: "purpose", kind: "select", optionsKey: "form.purposeOptions" },
    { name: "needs", labelKey: "needs", kind: "textarea" },
  ],
  search: [
    { name: "name", labelKey: "name", kind: "text", required: true },
    { name: "phone", labelKey: "phone", kind: "tel", required: true },
    { name: "propertyType", labelKey: "propertyType", kind: "select", required: true, optionsKey: "owners.types" },
    { name: "cityRegion", labelKey: "cityRegion", kind: "text", required: true },
    { name: "budget", labelKey: "budget", kind: "text" },
    { name: "area", labelKey: "area", kind: "number" },
    { name: "purpose", labelKey: "purpose", kind: "select", optionsKey: "form.purposeOptions" },
    { name: "needs", labelKey: "needs", kind: "textarea" },
  ],
  collaboration: [
    { name: "name", labelKey: "name", kind: "text", required: true },
    { name: "phone", labelKey: "phone", kind: "tel", required: true },
    { name: "propertyType", labelKey: "propertyType", kind: "select", required: true, optionsKey: "owners.types" },
    { name: "cityRegion", labelKey: "cityRegion", kind: "text" },
    { name: "description", labelKey: "description", kind: "textarea", required: true },
  ],
};

export function LeadForm({ formType }: { formType: FormType }) {
  const t = useTranslations("form");
  const troot = useTranslations();
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const fields = fieldsByType[formType];

  function optionsFor(optionsKey?: string): string[] {
    if (!optionsKey) return [];
    const value = troot.raw(optionsKey);
    return Array.isArray(value) ? (value as string[]) : [];
  }

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    // Honeypot: real users never fill this — silently ignore bots.
    if ((data.get("company") as string)?.trim()) {
      setStatus("success");
      form.reset();
      return;
    }

    setStatus("sending");

    const lines: string[] = [`${t("waIntro")} (${t(`kind.${formType}`)})`];
    for (const field of fields) {
      const value = (data.get(field.name) as string)?.trim();
      if (value) lines.push(`${t(field.labelKey)}: ${value}`);
    }
    const text = encodeURIComponent(lines.join("\n"));
    const url = `${siteConfig.whatsapp}?text=${text}`;

    const whatsappWindow = window.open("about:blank", "_blank");
    if (whatsappWindow) {
      whatsappWindow.opener = null;
      whatsappWindow.location.href = url;
    } else {
      // Popup blocked — fall back to navigating the current tab.
      window.location.href = url;
    }
    setStatus("success");
    form.reset();
  }

  if (status === "success") {
    return (
      <div className="flex flex-col items-center gap-4 rounded-2xl border border-gold/40 bg-ink-2 p-10 text-center">
        <div className="flex size-14 items-center justify-center rounded-full border border-gold text-gold">
          <CheckIcon className="size-7" />
        </div>
        <p className="text-lg text-cream">{t("success")}</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-5">
      {/* Honeypot — hidden from users, bots fill it */}
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label>
          Company
          <input type="text" name="company" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {fields.map((field) => {
          const full = field.kind === "textarea";
          return (
            <div
              key={field.name}
              className={`flex flex-col gap-2 ${full ? "md:col-span-2" : ""}`}
            >
              <label htmlFor={field.name} className="text-sm text-cream/80">
                {t(field.labelKey)}
                {field.required ? <span className="text-gold"> *</span> : null}
              </label>

              {field.kind === "textarea" ? (
                <textarea
                  id={field.name}
                  name={field.name}
                  required={field.required}
                  rows={4}
                  className="rounded-xl border border-line bg-ink px-4 py-3 text-cream outline-none transition-colors focus:border-gold"
                />
              ) : field.kind === "select" ? (
                <select
                  id={field.name}
                  name={field.name}
                  required={field.required}
                  defaultValue=""
                  className="rounded-xl border border-line bg-ink px-4 py-3 text-cream outline-none transition-colors focus:border-gold"
                >
                  <option value="" disabled>
                    {t("selectOption")}
                  </option>
                  {optionsFor(field.optionsKey).map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  id={field.name}
                  name={field.name}
                  type={field.kind}
                  required={field.required}
                  dir={field.kind === "tel" || field.kind === "email" ? "ltr" : undefined}
                  className="rounded-xl border border-line bg-ink px-4 py-3 text-cream outline-none transition-colors focus:border-gold"
                />
              )}
            </div>
          );
        })}
      </div>

      <p className="text-xs text-muted">{t("requiredNote")}</p>
      {formType === "owner" || formType === "search" ? (
        <p className="text-xs leading-relaxed text-muted">{t("uploadsHint")}</p>
      ) : null}
      <p className="rounded-xl border border-gold/20 bg-ink px-4 py-3 text-sm leading-relaxed text-cream/80">
        {t("manualSendNote")}
      </p>

      {status === "error" ? (
        <p className="rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-300">
          {t("error")}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={status === "sending"}
        className="inline-flex items-center justify-center rounded-full bg-gold px-8 py-3.5 text-sm font-medium text-ink transition-colors hover:bg-gold-soft disabled:opacity-60"
      >
        {status === "sending" ? t("sending") : t("submit")}
      </button>
    </form>
  );
}
