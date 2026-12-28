"use client";

import Image from "next/image";
import Link from "next/link";
import { formatPrice, getCategory, type Product } from "@/lib/store";
import { useCart, useLang, useToast } from "./Providers";

export function AddToCartButton({
  product,
  qty = 1,
  className = "",
}: {
  product: Product;
  qty?: number;
  className?: string;
}) {
  const { add } = useCart();
  const { t } = useLang();
  const toast = useToast();
  return (
    <button
      type="button"
      className={`btn btn-primary ${className}`}
      onClick={() => {
        add(product, qty);
        toast.show(t("added"));
      }}
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 5v14M5 12h14" />
      </svg>
      {t("add_to_cart")}
    </button>
  );
}

export function ProductCard({ product, priority = false }: { product: Product; priority?: boolean }) {
  const { lang, t } = useLang();
  const cat = getCategory(product.cat);
  const name = product.name[lang];

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-18px_rgba(23,20,15,0.35)]">
      <Link
        href={`/products/${product.id}`}
        className={`relative block aspect-[4/3] overflow-hidden ${product.contain ? "bg-white" : "bg-sand"}`}
        aria-label={name}
      >
        <Image
          src={`/products/${product.id}.jpg`}
          alt={name}
          fill
          priority={priority}
          sizes="(min-width:1280px) 300px, (min-width:1024px) 25vw, (min-width:640px) 33vw, 50vw"
          className={`transition-transform duration-500 group-hover:scale-[1.04] ${
            product.contain ? "object-contain" : "object-cover"
          }`}
        />
        <span className="absolute start-3 top-3 rounded-full bg-ink/85 px-3 py-1 text-[11px] font-bold text-white backdrop-blur">
          {cat.name[lang]}
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <h3 className="line-clamp-2 min-h-[3rem] text-base font-extrabold leading-6">
          <Link href={`/products/${product.id}`} className="hover:text-bamboo">
            {name}
          </Link>
        </h3>
        <p className="mt-1 line-clamp-2 min-h-[2.75rem] text-[0.85rem] leading-[1.4rem] text-muted">
          {product.desc[lang]}
        </p>

        <div className="mt-3 flex items-end justify-between gap-2">
          <div>
            <div className="text-xl font-black text-bamboo-dark" dir="ltr">
              {formatPrice(product.price, lang)}
            </div>
          </div>
          <span className="rounded-full bg-amber/20 px-2.5 py-1 text-[11px] font-bold text-ink-soft">
            {t("ask_availability")}
          </span>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2">
          <Link href={`/products/${product.id}`} className="btn btn-outline !px-3 !py-2.5 !text-sm">
            {t("view_details")}
          </Link>
          <AddToCartButton product={product} className="!px-3 !py-2.5 !text-sm" />
        </div>
      </div>
    </article>
  );
}

export function ProductGrid({ items, priorityCount = 0 }: { items: Product[]; priorityCount?: number }) {
  return (
    <div className="grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 sm:gap-6">
      {items.map((p, i) => (
        <ProductCard key={p.id} product={p} priority={i < priorityCount} />
      ))}
    </div>
  );
}
