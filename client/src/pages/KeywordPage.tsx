/**
 * صفحة كلمة مفتاحية (عمرة من الرياض، رمضان، بالباص، المدينة) —
 * تصميم موافق لهوية الصفحة الرئيسية مع محتوى أصلي وروابط داخلية.
 */
import Header from "@/components/landing/Header";
import Footer from "@/components/landing/Footer";
import FloatingWhatsApp from "@/components/landing/FloatingWhatsApp";
import MobileCtaBar from "@/components/landing/MobileCtaBar";
import WhatsAppIcon from "@/components/landing/WhatsAppIcon";
import { ASSETS, waLink } from "@/lib/brand";
import type { KeywordPageData } from "@/data/keyword-pages";
import { KEYWORD_PAGES } from "@/data/keyword-pages";
import { CheckCircle2 } from "lucide-react";

const OTHER_LABELS: Record<string, string> = {
  "umrah-from-riyadh": "عمرة من الرياض",
  "umrah-ramadan": "عمرة رمضان من الرياض",
  "umrah-by-bus": "العمرة بالباص من الرياض",
  "madinah-ziyarah": "زيارة المدينة المنورة",
};

export default function KeywordPage({ page }: { page: KeywordPageData }) {
  const heroImg = (ASSETS as unknown as Record<string, string>)[page.imageKey] ?? ASSETS.makkahAerial;
  const others = Object.values(KEYWORD_PAGES).filter((p) => p.slug !== page.slug);

  return (
    <div className="min-h-screen bg-[var(--ivory)]">
      <Header />
      <main>
        {/* ترويسة الصفحة */}
        <section className="relative pt-36 pb-20 bg-[var(--emerald-deep)] overflow-hidden">
          <div
            className="absolute inset-0 opacity-[0.06] pointer-events-none"
            style={{ backgroundImage: `url(${ASSETS.pattern})`, backgroundSize: "420px" }}
          />
          <div className="container relative">
            <nav aria-label="مسار الصفحة" className="text-[var(--ivory)]/50 text-xs mb-6">
              <a href="/" className="hover:text-[var(--gold-soft)] transition-colors">الرئيسية</a>
              <span className="mx-2">/</span>
              <span className="text-[var(--gold-soft)]">{page.h1}</span>
            </nav>
            <span className="kicker">{page.kicker}</span>
            <h1 className="mt-4 text-3xl md:text-5xl font-bold text-[var(--ivory)] leading-[1.3]">{page.h1}</h1>
            <p className="mt-5 text-[var(--ivory)]/75 text-base md:text-lg leading-loose max-w-2xl font-light">
              {page.heroSubtitle}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={waLink(page.whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-8 py-3.5 rounded-full bg-[var(--gold)] text-[var(--emerald-deep)] font-bold transition-all hover:brightness-110 active:scale-95"
              >
                <WhatsAppIcon className="w-4 h-4" />
                {page.ctaText}
              </a>
              <a
                href="/contact"
                className="inline-flex items-center px-8 py-3.5 rounded-full border border-[var(--gold)]/50 text-[var(--gold-soft)] font-semibold transition-all hover:bg-[var(--gold)]/10"
              >
                املأ نموذج الاستفسار
              </a>
            </div>
          </div>
        </section>

        {/* مقدمة */}
        <section className="py-16 md:py-20">
          <div className="container max-w-4xl">
            <p className="text-lg md:text-xl leading-loose text-[var(--charcoal)]/85">{page.intro}</p>

            {page.slug === "umrah-from-riyadh" && (
              <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-white rounded-2xl border border-[var(--gold)]/30 p-5 text-center shadow-sm">
                  <span className="inline-block text-xs font-bold text-[var(--gold)] mb-1">عرض العزاب</span>
                  <p className="text-lg font-bold text-[var(--emerald-deep)]">يبدأ من 99 ريال</p>
                  <p className="text-xs text-[var(--charcoal)]/70 mt-1">نقل بالباص + سكن فندقي</p>
                </div>
                <div className="bg-white rounded-2xl border border-[var(--gold)]/30 p-5 text-center shadow-sm">
                  <span className="inline-block text-xs font-bold text-[var(--gold)] mb-1">عروض العوائل</span>
                  <p className="text-lg font-bold text-[var(--emerald-deep)]">أسعار خاصة للعوائل</p>
                  <p className="text-xs text-[var(--charcoal)]/70 mt-1">غرف عائلية وخصوصية تامة</p>
                </div>
                <div className="bg-white rounded-2xl border border-[var(--gold)]/30 p-5 text-center shadow-sm">
                  <span className="inline-block text-xs font-bold text-[var(--gold)] mb-1">رحلات VIP</span>
                  <p className="text-lg font-bold text-[var(--emerald-deep)]">كل اثنين وخميس</p>
                  <p className="text-xs text-[var(--charcoal)]/70 mt-1">حافلات وفنادق فئة أعلى</p>
                </div>
                <div className="bg-white rounded-2xl border border-[var(--gold)]/30 p-5 text-center shadow-sm">
                  <span className="inline-block text-xs font-bold text-[var(--gold)] mb-1">الانطلاق من الرياض</span>
                  <p className="text-lg font-bold text-[var(--emerald-deep)]">طوال الأسبوع</p>
                  <p className="text-xs text-[var(--charcoal)]/70 mt-1">
                    <a href="/hotels" className="underline hover:text-[var(--emerald-deep)]">استعرض فنادق مكة</a>
                  </p>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* الأقسام */}
        {page.sections.map((section, i) => (
          <section key={section.heading} className={`py-14 md:py-16 ${i % 2 === 0 ? "bg-white" : "bg-ivory-rich"}`}>
            <div className="container max-w-4xl">
              <div className="flex items-center gap-3 mb-6">
                <span className="w-8 h-[1px] bg-[var(--gold)]" />
                <span className="text-[var(--gold)] text-xs font-semibold tracking-[0.2em]">{String(i + 1).padStart(2, "0")}</span>
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-[var(--emerald-deep)] leading-snug">{section.heading}</h2>
              {section.paragraphs.map((p) => (
                <p key={p.slice(0, 24)} className="mt-5 text-base leading-loose text-[var(--charcoal)]/80">{p}</p>
              ))}
              {section.bullets && (
                <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {section.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-3 text-sm text-[var(--charcoal)]/85 bg-[var(--ivory)] rounded-xl border border-[var(--gold)]/15 px-4 py-3">
                      <CheckCircle2 className="w-4 h-4 text-[var(--gold)] shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </section>
        ))}

        {/* صورة */}
        <section className="py-10">
          <div className="container max-w-4xl">
            <figure className="relative rounded-3xl overflow-hidden h-[280px] md:h-[400px] shadow-[0_24px_64px_rgba(11,61,46,0.18)]">
              <img src={heroImg} alt={page.h1} loading="lazy" className="w-full h-full object-cover" />
              <div className="absolute inset-0 ring-1 ring-inset ring-[var(--gold)]/30 rounded-3xl pointer-events-none" />
            </figure>
          </div>
        </section>

        {/* الأسئلة الشائعة */}
        <section className="py-16 md:py-20 bg-white">
          <div className="container max-w-4xl">
            <h2 className="text-2xl md:text-3xl font-bold text-[var(--emerald-deep)]">أسئلة شائعة عن {OTHER_LABELS[page.slug] ?? page.h1}</h2>
            <div className="mt-8 space-y-4">
              {page.faqs.map((f) => (
                <details key={f.q} className="group bg-[var(--ivory)] rounded-2xl border border-[var(--gold)]/15 px-6 py-5 open:shadow-md transition-shadow">
                  <summary className="cursor-pointer list-none flex items-center justify-between gap-4 font-bold text-[var(--emerald-deep)]">
                    {f.q}
                    <span className="text-[var(--gold)] text-xl leading-none transition-transform group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-4 text-sm leading-loose text-[var(--charcoal)]/75">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* روابط داخلية */}
        <section className="py-14">
          <div className="container max-w-4xl">
            <h2 className="text-xl font-bold text-[var(--emerald-deep)] mb-6">صفحات قد تهمك</h2>
            <div className="flex flex-wrap gap-3">
              {others.map((p) => (
                <a
                  key={p.slug}
                  href={`/${p.slug}`}
                  className="px-5 py-2.5 rounded-full border border-[var(--gold)]/30 text-[var(--emerald-deep)] text-sm font-semibold hover:bg-[var(--gold)]/10 transition-colors"
                >
                  {OTHER_LABELS[p.slug] ?? p.h1}
                </a>
              ))}
              <a href="/#hotels" className="px-5 py-2.5 rounded-full border border-[var(--gold)]/30 text-[var(--emerald-deep)] text-sm font-semibold hover:bg-[var(--gold)]/10 transition-colors">
                الفنادق المتاحة
              </a>
              <a href="/contact" className="px-5 py-2.5 rounded-full border border-[var(--gold)]/30 text-[var(--emerald-deep)] text-sm font-semibold hover:bg-[var(--gold)]/10 transition-colors">
                تواصل معنا
              </a>
            </div>
          </div>
        </section>

        {/* دعوة أخيرة */}
        <section className="py-16 bg-[var(--emerald-deep)]">
          <div className="container max-w-3xl text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-[var(--ivory)]">جاهز تبدأ؟ راسلنا الآن</h2>
            <p className="mt-4 text-[var(--ivory)]/70 leading-loose">أرسل لنا المدة والوجهة وعدد المسافرين، ونرتب لك برنامجك كاملًا عبر واتساب.</p>
            <a
              href={waLink(page.whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-3 px-8 py-3.5 rounded-full bg-[var(--gold)] text-[var(--emerald-deep)] font-bold transition-all hover:brightness-110 active:scale-95"
            >
              <WhatsAppIcon className="w-4 h-4" />
              {page.ctaText}
            </a>
          </div>
        </section>
      </main>
      <Footer />
      <FloatingWhatsApp />
      <MobileCtaBar />
    </div>
  );
}
