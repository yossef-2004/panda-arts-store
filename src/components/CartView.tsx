"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { SITE, formatPrice, getProduct, type Product } from "@/lib/store";
import { useCart, useLang, useToast } from "./Providers";

export function CartView() {
  const { lines, ready, total, count, setQty, remove, clear } = useCart();
  const { lang, t } = useLang();
  const toast = useToast();
  const [name, setName] = useState("");
  const [notes, setNotes] = useState("");

  const rows = useMemo(
    () =>
      lines
        .map((l) => ({ product: getProduct(l.id) as Product, qty: l.qty }))
        .filter((r) => r.product),
    [lines],
  );

  const orderText = useMemo(() => {
    const out: string[] = [t("order_heading"), ""];
    if (name.trim()) out.push(`${t("order_name")}: ${name.trim()}`, "");
    rows.forEach((r, i) => {
      out.push(
        `${i + 1}) ${r.product.name[lang]} [#${r.product.id}] × ${r.qty} = ${formatPrice(r.product.price * r.qty, lang)}`,
      );
    });
    out.push("", `${t("order_total")}: ${formatPrice(total, lang)}`);
    if (notes.trim()) out.push("", `${t("order_notes")}: ${notes.trim()}`);
    return out.join("\n");
  }, [rows, total, name, notes, lang, t]);

  const mailto = `mailto:${SITE.email}?subject=${encodeURIComponent(t("order_subject"))}&body=${encodeURIComponent(orderText)}`;

  async function copy() {
    try {
      await navigator.clipboard.writeText(orderText);
      toast.show(t("copied"));
      return true;
    } catch {
      return false;
    }
  }

  async function sendFacebook() {
    await copy();
    window.open(SITE.facebook, "_blank", "noopener,noreferrer");
  }

  if (!ready) {
    return <div className="container-x py-24 text-center text-muted">…</div>;
  }

  if (!rows.length) {
    return (
      <div className="container-x py-20 text-center">
        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-sand text-4xl" aria-hidden="true">
          🛒
        </div>
        <h1 className="section-title">{t("cart_empty")}</h1>
        <p className="mt-3 text-muted">{t("cart_empty_sub")}</p>
        <Link href="/shop" className="btn btn-primary mt-8">
          {t("browse_all")}
        </Link>
      </div>
    );
  }

  return (
    <div className="container-x py-10 lg:py-14">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
        <h1 className="section-title">{t("cart_title")}</h1>
        <button type="button" onClick={clear} className="text-sm font-bold text-muted underline-offset-4 hover:text-red-700 hover:underline">
          {t("clear_cart")}
        </button>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr]">
        <ul className="space-y-4">
          {rows.map(({ product: p, qty }) => (
            <li key={p.id} className="flex gap-4 rounded-3xl border border-line bg-white p-3 sm:p-4">
              <Link
                href={`/products/${p.id}`}
                className={`relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl sm:h-28 sm:w-28 ${p.contain ? "bg-white" : "bg-sand"}`}
              >
                <Image
                  src={`/products/${p.id}.jpg`}
                  alt={p.name[lang]}
                  fill
                  sizes="112px"
                  className={p.contain ? "object-contain" : "object-cover"}
                />
              </Link>

              <div className="flex min-w-0 flex-1 flex-col">
                <Link href={`/products/${p.id}`} className="line-clamp-2 font-extrabold leading-6 hover:text-bamboo">
                  {p.name[lang]}
                </Link>
                <div className="mt-0.5 text-sm text-muted" dir="ltr" style={{ textAlign: lang === "ar" ? "right" : "left" }}>
                  {t("unit_price")}: {formatPrice(p.price, lang)}
                </div>

                <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-3">
                  <div className="inline-flex items-center rounded-full border border-line" role="group" aria-label={t("qty")}>
                    <button
                      type="button"
                      className="h-9 w-9 text-lg font-bold hover:text-bamboo"
                      onClick={() => setQty(p.id, qty - 1)}
                      aria-label="-"
                    >
                      −
                    </button>
                    <span className="w-7 text-center text-sm font-black">{qty}</span>
                    <button
                      type="button"
                      className="h-9 w-9 text-lg font-bold hover:text-bamboo"
                      onClick={() => setQty(p.id, qty + 1)}
                      aria-label="+"
                    >
                      +
                    </button>
                  </div>
                  <div className="font-black text-bamboo-dark" dir="ltr">
                    {formatPrice(p.price * qty, lang)}
                  </div>
                  <button
                    type="button"
                    onClick={() => remove(p.id)}
                    className="rounded-full px-3 py-1.5 text-sm font-bold text-red-700 hover:bg-red-50"
                  >
                    ✕ {t("remove")}
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <aside className="h-fit rounded-3xl border border-line bg-white p-5 sm:p-6 lg:sticky lg:top-24">
          <dl className="space-y-2 text-sm">
            <div className="flex justify-between">
              <dt className="text-muted">{t("subtotal")}</dt>
              <dd className="font-bold">{count}</dd>
            </div>
            <div className="flex items-center justify-between border-t border-line pt-3 text-lg">
              <dt className="font-extrabold">{t("total")}</dt>
              <dd className="font-black text-bamboo-dark" dir="ltr">
                {formatPrice(total, lang)}
              </dd>
            </div>
          </dl>
          <p className="mt-3 text-xs leading-6 text-muted">{t("price_note")}</p>

          <div className="mt-6 border-t border-line pt-5">
            <h2 className="text-lg font-extrabold">{t("checkout")}</h2>
            <p className="mt-1 text-sm leading-7 text-muted">{t("checkout_help")}</p>

            <div className="mt-4 space-y-3">
              <input
                className="input"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={t("your_name")}
                aria-label={t("your_name")}
              />
              <textarea
                className="input min-h-24 resize-y"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder={t("your_notes")}
                aria-label={t("your_notes")}
              />
            </div>

            <div className="mt-4 grid gap-2">
              <a href={mailto} className="btn btn-primary">
                ✉ {t("send_email")}
              </a>
              <button type="button" onClick={sendFacebook} className="btn btn-amber">
                f {t("send_fb")}
              </button>
              <p className="text-xs text-muted">{t("fb_hint")}</p>
              <button type="button" onClick={copy} className="btn btn-outline !py-2.5 !text-sm">
                ⧉ {t("copy_order")}
              </button>
            </div>
          </div>

          <Link href="/shop" className="mt-5 block text-center text-sm font-bold text-bamboo hover:underline">
            {t("continue_shopping")}
          </Link>
        </aside>
      </div>
    </div>
  );
}
