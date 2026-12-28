import type { Metadata } from "next";
import { ContactSection } from "@/components/ContactSection";

export const metadata: Metadata = { title: "تواصل معنا | Contact" };

export default function ContactPage() {
  return (
    <div className="pt-6">
      <ContactSection heading="h1" />
    </div>
  );
}
