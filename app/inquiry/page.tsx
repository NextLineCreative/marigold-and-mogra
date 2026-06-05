import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { InquiryForm } from "@/components/forms/inquiry-form";

export const metadata: Metadata = {
  title: "Inquiry",
  description:
    "Tell us your love story. A few gentle questions about the two of you and the wedding you're dreaming of — we read and reply to every one.",
  alternates: { canonical: "/inquiry" },
  openGraph: { title: "Tell us your love story · Marigold & Mogra", url: "/inquiry" },
};

export default function InquiryPage() {
  return (
    <>
      <PageHeader
        eyebrow="Let's begin"
        title="Tell us your"
        script="love story"
        lead="There's no such thing as too early, too small, or too undecided. Wherever you are, we'd love to hear from you."
      />
      <section className="px-6 pb-28 sm:px-8">
        <InquiryForm />
      </section>
    </>
  );
}
