"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { CATEGORIES, PRODUCTS, normalizeArabic, type CategoryId } from "@/lib/store";
import { useLang } from "./Providers";
import { ProductGrid } from "./ProductCard";
import { BackButton } from "./BackButton";

type Sort = "default" | "price_asc" | "price_desc" | "name";

export function ShopClient() {
  const params = useSearchParams();
  const cat = params.get("cat") ?? "all";
  const q = params.get("q") ?? "";
  // remount when the URL changes from outside (header / footer / home links)
  return <ShopInner key={`${cat}|${q}`} initialCat={cat} initialQ={q} />;
}

function ShopInner({ initialCat, initialQ }: { initialCat: string; initialQ: string }) {
  const { t, lang } = useLang();
  const valid = CATEGORIES.some((c) => c.id === initialCat);
  const [cat, setCat] = useState<CategoryId | "all">(valid ? (initialCat as CategoryId) : "all");
  const [q, setQ] = useState(initialQ);
  const [sort, setSort] = useState<Sort>("default");

  const counts = useMemo(() => {
    const m: Record<string, number> = { all: PRODUCTS.length };
    for (const p of PRODUCTS) m[p.cat] = (m[p.cat] ?? 0) + 1;
    return m;
  }, []);

  const items = useMemo(() => {
    const needle = normalizeArabic(q);
    let list = PRODUCTS.filter((p) => {
      if (cat !== "all" && p.cat !== cat) return false;
      if (!needle) return true;
      const hay = normalizeArabic(`${p.name.ar} ${p.name.en} ${p.desc.ar} ${p.desc.en} ${p.id}`);
      return needle.split(/\s+/).every((w) => hay.includes(w));
    });
    if (sort === "price_asc") list = [...list].sort((a, b) => a.price - b.price);
    else if (sort === "price_desc") list = [...list].sort((a, b) => b.price - a.price);
    else if (sort === "name")
      list = [...list].sort((a, b) => a.name[lang].localeCompare(b.name[lang], lang));
    return list;
  }, [cat, q, sort, lang]);

  const chip = (active: boolean) =>
    `whitespace-nowrap rounded-full border px-4 py-2 text-sm font-bold transition-colors ${
      active ? "border-ink bg-ink text-white" : "border-line bg-white text-ink hover:border-ink"
    }`;

  return (
    <div className="container-x py-10 lg:py-14">
      <div className="mb-6">
        <BackButton />
      </div>
      <div className="mb-8">
        <h1 className="section-title">{t("shop_title")}</h1>
      </div>

      <div className="mb-6 grid gap-3 md:grid-cols-[1fr_auto]">
        <div className="relative">
          <svg
            className="pointer-events-none absolute start-4 top-1/2 -translate-y-1/2 text-muted"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="M20 20l-3.5-3.5" />
          </svg>
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={t("search_ph")}
            aria-label={t("search_ph")}
            className="input !ps-11"
          />
        </div>
        <label className="flex items-center gap-2 text-sm font-bold">
          <span className="text-muted">{t("sort")}</span>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as Sort)}
            className="input !w-auto !py-2.5"
          >
            <option value="default">{t("sort_default")}</option>
            <option value="price_asc">{t("sort_price_asc")}</option>
            <option value="price_desc">{t("sort_price_desc")}</option>
            <option value="name">{t("sort_name")}</option>
          </select>
        </label>
      </div>

      <div className="-mx-5 mb-6 flex gap-2 overflow-x-auto px-5 pb-2 lg:mx-0 lg:flex-wrap lg:px-0" role="tablist">
        <button type="button" className={chip(cat === "all")} onClick={() => setCat("all")}>
          {t("all")} ({counts.all})
        </button>
        {CATEGORIES.map((c) => (
          <button key={c.id} type="button" className={chip(cat === c.id)} onClick={() => setCat(c.id)}>
            {c.name[lang]} ({counts[c.id] ?? 0})
          </button>
        ))}
      </div>

      <p className="mb-5 text-sm font-semibold text-muted">
        {items.length} {t("results")}
      </p>

      {items.length ? (
        <ProductGrid items={items} priorityCount={4} />
      ) : (
        <div className="rounded-3xl border border-dashed border-line bg-white py-20 text-center">
          <p className="text-lg font-bold">{t("no_results")}</p>
          <button
            type="button"
            className="btn btn-primary mt-5"
            onClick={() => {
              setQ("");
              setCat("all");
              setSort("default");
            }}
          >
            {t("reset")}
          </button>
        </div>
      )}
    </div>
  );
}
