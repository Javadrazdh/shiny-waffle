import Image from "@/components/Img";
import { getLocale, getTranslations } from "next-intl/server";
import { LinkButton } from "@/components/ui";
import { advisorName, siteConfig } from "@/config/site";
import type { Locale } from "@/i18n/routing";

export async function Hero() {
  const locale = (await getLocale()) as Locale;
  const t = await getTranslations("hero");
  const tc = await getTranslations("cta");

  return (
    <section className="relative flex min-h-[92vh] items-center overflow-hidden">
      <Image
        src="/images/hero.jpg"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-ink/85 via-ink/70 to-ink" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink/80 to-transparent" />

      <div className="container-luxe relative z-10 pt-24">
        <div className="max-w-3xl">
          <p className="animate-fade-up text-sm uppercase tracking-[0.25em] text-gold">
            {t("eyebrow")}
          </p>
          <h1
            className="animate-fade-up text-display mt-6 text-4xl leading-[1.1] text-cream sm:text-5xl lg:text-6xl xl:text-7xl"
            style={{ animationDelay: "0.1s" }}
          >
            {t("title")}
          </h1>
          <p
            className="animate-fade-up mt-6 max-w-2xl text-base leading-relaxed text-cream/80 md:text-lg"
            style={{ animationDelay: "0.2s" }}
          >
            {t("subtitle")}
          </p>
          <a
            href={`tel:${siteConfig.phone.tel}`}
            aria-label={`${advisorName[locale]} ${siteConfig.phone.displayLatin}`}
            className="animate-fade-up mt-7 inline-flex flex-col gap-1 rounded-xl border border-gold/50 bg-ink/55 px-5 py-4 transition-colors hover:bg-ink/80"
            style={{ animationDelay: "0.25s" }}
          >
            <span className="text-lg font-bold text-cream md:text-xl">
              {advisorName[locale]}
            </span>
            <span className="text-xl font-extrabold tracking-wide text-gold md:text-2xl" dir="ltr">
              {siteConfig.phone.displayLatin}
            </span>
          </a>
          <div
            className="animate-fade-up mt-10 flex flex-wrap gap-3"
            style={{ animationDelay: "0.3s" }}
          >
            <LinkButton href="/contact" variant="gold" withArrow>
              {tc("consult")}
            </LinkButton>
            <LinkButton href="/owners" variant="outline">
              {tc("listProperty")}
            </LinkButton>
            <LinkButton href="/buyers" variant="outline">
              {tc("requestBuy")}
            </LinkButton>
            <LinkButton href="/search" variant="ghost">
              {tc("requestSearch")}
            </LinkButton>
          </div>
        </div>
      </div>
    </section>
  );
}
