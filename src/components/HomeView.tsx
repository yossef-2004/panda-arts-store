"use client";

import Image from "next/image";
import Link from "next/link";
import {
  CATEGORIES,
  FEATURED_IDS,
  LATEST_IDS,
  PRODUCTS,
  getProduct,
  productsByIds,
} from "@/lib/store";
import { useLang } from "./Providers";
import { ProductGrid } from "./ProductCard";
import { ContactSection } from "./ContactSection";

function SectionHead({
  title,
  sub,
  href,
  cta,
}: {
  title: string;
  sub?: string;
  href?: string;
  cta?: string;
}) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
      <div>
        <h2 className="section-title">{title}</h2>
        {sub && <p className="mt-2 text-muted">{sub}</p>}
      </div>
      {href && cta && (
        <Link href={href} className="btn btn-outline !py-2.5 !text-sm">
          {cta} <span className="flip-rtl">→</span>
        </Link>
      )}
    </div>
  );
}

export function HomeView() {
  const { t, lang } = useLang();
  const latest = productsByIds(LATEST_IDS);
  const featured = productsByIds(FEATURED_IDS);

  const mosaic = ["004", "009", "052"].map((id) => getProduct(id)!);

  return (
    <>
      {/* ------------------------------ Hero ------------------------------ */}
      <section className="relative overflow-hidden bg-ink text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 start-[-10%] h-96 w-96 rounded-full bg-bamboo/30 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-32 end-[-10%] h-96 w-96 rounded-full bg-amber/20 blur-3xl"
        />
        <div className="container-x relative grid items-center gap-10 py-12 lg:grid-cols-[1fr_1.1fr] lg:gap-14 lg:py-20">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-bold text-amber ring-1 ring-white/15">
              ● {t("hero_kicker")}
            </span>
            <h1 className="mt-5 text-[2.1rem] font-black leading-[1.25] sm:text-5xl lg:text-[3.4rem]">
              {t("hero_title")}
            </h1>
            <p className="mt-5 max-w-xl text-base leading-8 text-white/75 sm:text-lg">{t("hero_text")}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/shop" className="btn btn-amber !px-7 !py-3.5">
                {t("hero_cta")} <span className="flip-rtl">→</span>
              </Link>
              <Link href="/contact" className="btn btn-light !px-7 !py-3.5">
                {t("hero_cta2")}
              </Link>
            </div>
            <dl className="mt-10 flex gap-8 border-t border-white/10 pt-6">
              <div>
                <dt className="sr-only">{t("stat_products")}</dt>
                <dd className="text-3xl font-black text-amber">{PRODUCTS.length}</dd>
                <p className="text-sm text-white/60">{t("stat_products")}</p>
              </div>
              <div>
                <dt className="sr-only">{t("stat_categories")}</dt>
                <dd className="text-3xl font-black text-amber">{CATEGORIES.length}</dd>
                <p className="text-sm text-white/60">{t("stat_categories")}</p>
              </div>
            </dl>
          </div>

          <div className="grid h-[340px] grid-cols-5 grid-rows-2 gap-3 sm:h-[440px] lg:h-[540px]">
            {mosaic.map((p, i) => (
              <Link
                key={p.id}
                href={`/products/${p.id}`}
                className={`group relative overflow-hidden rounded-3xl ring-1 ring-white/10 ${
                  i === 0 ? "col-span-3 row-span-2" : "col-span-2"
                }`}
              >
                <Image
                  src={`/products/${p.id}.jpg`}
                  alt={p.name[lang]}
                  fill
                  priority={i === 0}
                  sizes={i === 0 ? "(min-width:1024px) 34vw, 60vw" : "(min-width:1024px) 22vw, 40vw"}
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent p-3 pt-10 text-xs font-bold sm:text-sm">
                  <span className="line-clamp-1">{p.name[lang]}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------ About ----------------------------- */}
      <section className="container-x py-16 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-center">
          <div>
            <h2 className="section-title">{t("about_title")}</h2>
            <p className="mt-4 max-w-2xl text-lg leading-9 text-ink-soft">{t("about_text")}</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
            {[
              ["about_p1", "about_p1d", "📷"],
              ["about_p2", "about_p2d", "📐"],
              ["about_p3", "about_p3d", "✉"],
            ].map(([a, b, icon]) => (
              <div key={a} className="flex gap-4 rounded-2xl border border-line bg-white p-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-sand text-xl">
                  {icon}
                </span>
                <div>
                  <h3 className="font-extrabold">{t(a as "about_p1")}</h3>
                  <p className="mt-0.5 text-sm leading-6 text-muted">{t(b as "about_p1d")}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --------------------------- Categories --------------------------- */}
      <section className="bg-sand/60 py-16 lg:py-20">
        <div className="container-x">
          <SectionHead title={t("categories")} sub={t("categories_sub")} />
          <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {CATEGORIES.map((c, i) => {
              const count = PRODUCTS.filter((p) => p.cat === c.id).length;
              return (
                <Link
                  key={c.id}
                  href={`/shop?cat=${c.id}`}
                  className={`group relative isolate overflow-hidden rounded-3xl bg-ink ${
                    i === 0 ? "col-span-2 aspect-[2/1] lg:col-span-2" : "aspect-square"
                  }`}
                >
                  <Image
                    src={`/products/${c.cover}.jpg`}
                    alt={c.name[lang]}
                    fill
                    sizes={i === 0 ? "(min-width:1024px) 50vw, 100vw" : "(min-width:1024px) 25vw, 50vw"}
                    className="-z-10 object-cover opacity-90 transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-4 text-white sm:p-5">
                    <h3 className="text-base font-black leading-tight sm:text-xl">{c.name[lang]}</h3>
                    <p className="mt-1 hidden text-xs leading-5 text-white/75 sm:line-clamp-2 sm:block">{c.desc[lang]}</p>
                    <span className="mt-2 inline-block rounded-full bg-amber px-2.5 py-0.5 text-[11px] font-black text-ink">
                      {count} {t("items")}
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ----------------------------- Latest ----------------------------- */}
      <section className="container-x py-16 lg:py-20">
        <SectionHead title={t("latest")} sub={t("latest_sub")} href="/shop" cta={t("view_all")} />
        <ProductGrid items={latest} />
      </section>

      {/* ---------------------------- Featured ---------------------------- */}
      <section className="container-x pb-4">
        <SectionHead title={t("featured")} sub={t("featured_sub")} href="/shop" cta={t("view_all")} />
        <ProductGrid items={featured} />
        <div className="mt-10 text-center">
          <Link href="/shop" className="btn btn-primary !px-8 !py-3.5">
            {t("browse_all")} <span className="flip-rtl">→</span>
          </Link>
        </div>
      </section>

      <ContactSection />
    </>
  );
}
