"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { IMAGE_DIMS, SITE, formatPrice, getCategory, related, type Product } from "@/lib/store";
import { useLang } from "./Providers";
import { AddToCartButton, ProductGrid } from "./ProductCard";
import { BackButton } from "./BackButton";

export function ProductDetail({ product }: { product: Product }) {
  const { lang, t } = useLang();
  const [qty, setQty] = useState(1);
  const [zoom, setZoom] = useState(false);
  const cat = getCategory(product.cat);
  const name = product.name[lang];
  const similar = related(product, 4);

  useEffect(() => {
    if (!zoom) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setZoom(false);
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [zoom]);

  const specs: { label: string; value: string }[] = [
    { label: t("category"), value: cat.name[lang] },
  ];
  if (product.size) specs.push({ label: t("size"), value: product.size[lang] });
  if (product.scale) specs.push({ label: t("scale"), value: product.scale });
  if (product.material) specs.push({ label: t("material"), value: product.material[lang] });
  if (product.notes?.length)
    specs.push({ label: t("features"), value: product.notes.map((n) => n[lang]).join(" • ") });
  specs.push({ label: t("availability"), value: t("availability_note") });

  const subject = encodeURIComponent(`${t("inquire")}: ${name}`);
  const body = encodeURIComponent(`${name} (${product.id})`);

  return (
    <div className="container-x py-8 lg:py-12">
      <nav className="mb-6 flex flex-wrap items-center gap-2 text-sm font-semibold text-muted" aria-label="Breadcrumb">
        <Link href="/shop" className="hover:text-ink">
          {t("nav_shop")}
        </Link>
        <span aria-hidden="true">/</span>
        <Link href={`/shop?cat=${cat.id}`} className="hover:text-ink">
          {cat.name[lang]}
        </Link>
      </nav>

      <div className="grid gap-8 lg:grid-cols-[1.15fr_1fr] lg:gap-12">
        <div>
          <button
            type="button"
            onClick={() => setZoom(true)}
            className="group relative block w-full overflow-hidden rounded-[2rem] border border-line bg-white"
            aria-label={t("zoom")}
          >
            <Image
              src={`/products/${product.id}.jpg`}
              alt={name}
              width={IMAGE_DIMS[product.id][0]}
              height={IMAGE_DIMS[product.id][1]}
              priority
              sizes="(min-width:1024px) 55vw, 100vw"
              className="mx-auto h-auto max-h-[78vh] w-auto max-w-full object-contain"
            />
            <span className="absolute bottom-3 end-3 inline-flex items-center gap-1.5 rounded-full bg-ink/85 px-3 py-1.5 text-xs font-bold text-white backdrop-blur">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                <circle cx="11" cy="11" r="7" />
                <path d="M20 20l-3.5-3.5M11 8v6M8 11h6" />
              </svg>
              {t("zoom")}
            </span>
          </button>
        </div>

        <div>
          <span className="inline-block rounded-full bg-sand px-3 py-1 text-xs font-bold">{cat.name[lang]}</span>
          <h1 className="mt-3 text-3xl font-black leading-tight lg:text-4xl">{name}</h1>
          <div className="mt-4 text-3xl font-black text-bamboo-dark" dir="ltr" style={{ textAlign: lang === "ar" ? "right" : "left" }}>
            {formatPrice(product.price, lang)}
          </div>
          <p className="mt-5 text-base leading-8 text-ink-soft">{product.desc[lang]}</p>

          <dl className="mt-6 divide-y divide-line overflow-hidden rounded-2xl border border-line bg-white">
            {specs.map((s) => (
              <div key={s.label} className="grid grid-cols-[8.5rem_1fr] gap-3 px-4 py-3 text-sm sm:grid-cols-[10rem_1fr]">
                <dt className="font-bold text-muted">{s.label}</dt>
                <dd className="font-semibold">{s.value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center rounded-full border border-line bg-white" role="group" aria-label={t("qty")}>
              <button
                type="button"
                className="h-11 w-11 text-xl font-bold hover:text-bamboo"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                aria-label="-"
              >
                −
              </button>
              <span className="w-8 text-center font-black" aria-live="polite">
                {qty}
              </span>
              <button
                type="button"
                className="h-11 w-11 text-xl font-bold hover:text-bamboo"
                onClick={() => setQty((q) => Math.min(99, q + 1))}
                aria-label="+"
              >
                +
              </button>
            </div>
            <AddToCartButton product={product} qty={qty} className="flex-1 !py-3 sm:flex-none sm:!px-8" />
            <Link href="/cart" className="btn btn-outline !py-3">
              {t("nav_cart")}
            </Link>
          </div>

          <div className="mt-6 rounded-2xl bg-sand p-4">
            <p className="mb-3 text-sm font-extrabold">{t("inquire")}</p>
            <div className="flex flex-wrap gap-2">
              <a href={`mailto:${SITE.email}?subject=${subject}&body=${body}`} className="btn btn-amber !py-2.5 !text-sm">
                ✉ {t("inquire_email")}
              </a>
              <a href={SITE.facebook} target="_blank" rel="noopener noreferrer" className="btn btn-outline !py-2.5 !text-sm">
                f {t("inquire_fb")}
              </a>
            </div>
          </div>
        </div>
      </div>

      <section className="mt-16">
        <h2 className="section-title mb-6">{t("related")}</h2>
        <ProductGrid items={similar} />
      </section>

      {zoom && (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black/90 p-3 sm:p-8"
          role="dialog"
          aria-modal="true"
          onClick={() => setZoom(false)}
        >
          <button
            type="button"
            className="absolute end-4 top-4 rounded-full bg-white px-4 py-2 text-sm font-bold text-ink"
            onClick={() => setZoom(false)}
          >
            ✕ {t("close")}
          </button>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`/products/${product.id}.jpg`}
            alt={name}
            className="max-h-full max-w-full rounded-xl object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  );
}
