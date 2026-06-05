import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { ClosingCta } from "@/components/closing-cta";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import { faqs, faqCategories } from "@/lib/content/faq";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Answers to the questions couples ask us most — booking, pricing, packages, travel, weather, cultural ceremonies and how the day itself runs.",
  alternates: { canonical: "/faq" },
  openGraph: { title: "FAQ · Marigold & Mogra", url: "/faq" },
};

export default function FaqPage() {
  return (
    <>
      <PageHeader
        eyebrow="Questions & verse"
        title="Asked &"
        script="answered"
        lead="The questions couples bring us most, answered plainly. Still wondering something? Ask us directly — we'd rather you knew."
      />

      <div className="mx-auto max-w-3xl px-6 pb-24 sm:px-8">
        {faqCategories.map((category) => {
          const items = faqs.filter((f) => f.category === category);
          return (
            <section key={category} className="mt-14 first:mt-0">
              <h2 className="eyebrow border-b border-sage/40 pb-3 text-sage-deep">{category}</h2>
              <Accordion type="single" collapsible className="mt-2">
                {items.map((faq) => (
                  <AccordionItem key={faq.question} value={faq.question}>
                    <AccordionTrigger>{faq.question}</AccordionTrigger>
                    <AccordionContent>{faq.answer}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </section>
          );
        })}
      </div>

      <ClosingCta
        heading="Didn't find your answer?"
        body="Every wedding is its own question. Send us yours — there's no such thing as too early or too small."
      />
    </>
  );
}
