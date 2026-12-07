/**
 * الأسئلة الشائعة: محتوى متوافق مع FAQ Schema لبرامج العمرة من الرياض
 */
import { ASSETS } from "@/lib/brand";
import SectionHeading from "./SectionHeading";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const FAQS = [
  {
    q: "من أين تنطلق رحلات العمرة؟",
    a: "تنطلق رحلاتنا يوميًا من الرياض، وتصلك نقطة التجمع ووقت الانطلاق مع تفاصيل برنامجك.",
  },
  {
    q: "ما مدد الرحلات المتاحة؟",
    a: "عندنا برامج 3 أو 5 أو 7 أيام. تواصل معنا ونعرض عليك المواعيد المتاحة حاليًا.",
  },
  {
    q: "ماذا يشمل برنامج العمرة؟",
    a: "يشمل البرنامج النقل بالحافلات والإقامة الفندقية، ونطلعك على كل تفاصيل برنامجك قبل حجزك.",
  },
  {
    q: "كيف أعرف الفندق المتاح؟",
    a: "نعرض لك أسماء الفنادق ضمن برامجنا ونساعدك تختار الأنسب لموعدك وباقتك.",
  },
  {
    q: "هل توجد خصومات للعائلات والمجموعات؟",
    a: "نعم، عندنا عروض وخصومات للعائلات والمجموعات. أخبرنا بعدد المسافرين ونقدم لك العرض المناسب.",
  },
  {
    q: "كيف يتم الحجز؟",
    a: "أرسل لنا المدة والوجهة وعدد المسافرين عبر واتساب، ونرتب لك برنامجك ونؤكد حجزك.",
  },
];

export default function FAQ() {
  return (
    <section id="faq" className="relative py-20 md:py-28 bg-sand-rich section-gold-edge overflow-hidden">
      <div className="pattern-drift" style={{ backgroundImage: `url(${ASSETS.pattern})` }} />
      <span className="deco-ring float-slow w-56 h-56 top-16 -left-24 hidden lg:block" />
      <div className="container max-w-3xl relative">
        <SectionHeading kicker="أسئلة تهمك" title="الأسئلة الشائعة" subtitle="كل ما تحتاج معرفته عن المدة والوجهة والباقات والحجز من الرياض." center />

        <div className="reveal">
          <Accordion type="single" collapsible className="space-y-3">
            {FAQS.map((faq, i) => (
              <AccordionItem
                key={faq.q}
                value={`faq-${i}`}
                className="rounded-2xl border border-[var(--sand)] bg-white px-6 shadow-[0_4px_16px_rgba(11,61,46,0.04)] data-[state=open]:border-[var(--gold)]/50"
              >
                <AccordionTrigger className="text-right text-base md:text-lg font-semibold text-[var(--emerald-deep)] hover:no-underline py-5">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-[var(--charcoal)]/70 leading-loose pb-5">{faq.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
