import type { Metadata } from "next";
import { Suspense } from "react";
import { ShopClient } from "@/components/ShopClient";

export const metadata: Metadata = { title: "المتجر | Shop" };

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="container-x py-24 text-center text-muted">…</div>}>
      <ShopClient />
    </Suspense>
  );
}
