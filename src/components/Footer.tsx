"use client";

import Link from "next/link";
import { CATEGORIES, SITE } from "@/lib/store";
import { Logo } from "./Logo";
import { useLang } from "./Providers";

export function Footer() {
  const { t, lang } = useLang();
  return (
    <footer className="mt-24 bg-ink text-white/80">
      <div className="container-x grid gap-10 py-14 md:grid-cols-3">
        <div>
          <Logo light />
          <p className="mt-4 max-w-xs text-sm leading-7 text-white/60">{t("tagline")}</p>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-extrabold uppercase tracking-wider text-amber">{t("shop_cat")}</h3>
          <ul className="grid grid-cols-1 gap-2 text-sm">
            {CATEGORIES.map((c) => (
              <li key={c.id}>
                <Link href={`/shop?cat=${c.id}`} className="transition-colors hover:text-white">
                  {c.name[lang]}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-extrabold uppercase tracking-wider text-amber">{t("footer_contact")}</h3>
          <ul className="space-y-3 text-sm">
            <li>
              <a href={`mailto:${SITE.email}`} className="break-all transition-colors hover:text-white" dir="ltr">
                {SITE.email}
              </a>
            </li>
            <li>
              <a
                href={SITE.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-white"
              >
                {t("facebook")} ↗
              </a>
            </li>
            <li>
              <Link href="/cart" className="transition-colors hover:text-white">
                {t("nav_cart")}
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-white/50">
        © {new Date().getFullYear()} Panda Arts — {t("footer_rights")}
      </div>
    </footer>
  );
}
