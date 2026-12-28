"use client";

import { useState } from "react";
import { SITE } from "@/lib/store";
import { useLang } from "./Providers";

export function ContactSection({ heading = "h2" }: { heading?: "h1" | "h2" }) {
  const { t } = useLang();
  const [name, setName] = useState("");
  const [msg, setMsg] = useState("");
  const H = heading;

  const mailto = `mailto:${SITE.email}?subject=${encodeURIComponent(
    `Panda Arts – ${name || "Inquiry"}`,
  )}&body=${encodeURIComponent(`${name ? name + "\n\n" : ""}${msg}`)}`;

  return (
    <section id="contact" className="container-x py-16">
      <div className="overflow-hidden rounded-[2rem] bg-ink text-white">
        <div className="grid gap-10 p-6 sm:p-10 lg:grid-cols-2 lg:p-14">
          <div>
            <H className="text-3xl font-black leading-tight sm:text-4xl">{t("contact_title")}</H>
            <p className="mt-4 max-w-md leading-8 text-white/70">{t("contact_sub")}</p>

            <div className="mt-8 space-y-4">
              <div className="flex items-center gap-4 rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-amber text-xl text-ink">✉</span>
                <div className="min-w-0">
                  <div className="text-xs font-bold text-white/50">{t("email")}</div>
                  <a href={`mailto:${SITE.email}`} className="block break-all font-bold hover:text-amber" dir="ltr">
                    {SITE.email}
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-4 rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#1877f2] text-xl font-black">f</span>
                <div className="min-w-0">
                  <div className="text-xs font-bold text-white/50">{t("facebook")}</div>
                  <a href={SITE.facebook} target="_blank" rel="noopener noreferrer" className="block font-bold hover:text-amber">
                    Panda Arts — Facebook ↗
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <a href={`mailto:${SITE.email}`} className="btn btn-amber">
                ✉ {t("email_btn")}
              </a>
              <a href={SITE.facebook} target="_blank" rel="noopener noreferrer" className="btn btn-light">
                f {t("fb_btn")}
              </a>
            </div>
            <p className="mt-6 text-xs text-white/45">{t("contact_note")}</p>
          </div>

          <div className="rounded-3xl bg-white p-5 text-ink sm:p-7">
            <h3 className="text-xl font-extrabold">{t("contact_form")}</h3>
            <div className="mt-4 space-y-3">
              <input
                className="input"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={t("msg_name")}
                aria-label={t("msg_name")}
              />
              <textarea
                className="input min-h-36 resize-y"
                value={msg}
                onChange={(e) => setMsg(e.target.value)}
                placeholder={t("msg_text")}
                aria-label={t("msg_text")}
              />
              <a href={mailto} className="btn btn-primary w-full">
                ✉ {t("msg_send")}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
