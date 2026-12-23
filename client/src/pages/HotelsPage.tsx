/**
 * صفحة دليل فنادق مكة (/hotels) — تجمع كل الفنادق المتاحة ضمن برامج العمرة من الرياض
 * مع روابط مباشرة لصفحة كل فندق وتفاصيل الوصول للحرم وأنواع الغرف.
 */
import Header from "@/components/landing/Header";
import Footer from "@/components/landing/Footer";
import FloatingWhatsApp from "@/components/landing/FloatingWhatsApp";
import MobileCtaBar from "@/components/landing/MobileCtaBar";
import WhatsAppIcon from "@/components/landing/WhatsAppIcon";
import { ASSETS, waLink } from "@/lib/brand";
import { HOTELS_CORE } from "@/data/hotels-core";
import { ArrowLeft, CheckCircle2, MapPin, Star } from "lucide-react";

export default function HotelsPage() {
  return (
    <div className="min-h-screen bg-[var(--ivory)]">
      <Header />
      <main>
        <section className="relative pt-36 pb-16 bg-[var(--emerald-deep)] overflow-hidden">
          <div
            className="absolute inset-0 opacity-[0.06] pointer-events-none"
            style={{ backgroundImage: `url(${ASSETS.pattern})`, backgroundSize: "420px" }}
          />
          <div className="container relative">
            <nav aria-label="مسار الصفحة" className="text-[var(--ivory)]/50 text-xs mb-6">
              <a href="/" className="hover:text-[var(--gold-soft)] transition-colors">الرئيسية</a>
              <span className="mx-2">/</span>
              <span className="text-[var(--gold-soft)]">فنادق مكة</span>
            </nav>
            <span className="kicker">دليل الإقامة في مكة المكرمة</span>
            <h1 className="mt-4 text-3xl md:text-5xl font-bold text-[var(--ivory)] leading-[1.3]">
              فنادق مكة ضمن برامج العمرة من الرياض
            </h1>
            <p className="mt-5 text-[var(--ivory)]/75 text-base md:text-lg leading-loose max-w-2xl font-light">
              استعرض الفنادق المتاحة ضمن برامج مقصد الحرمين في شارع إبراهيم الخليل وأبراج البيت والعزيزية. اضغط على أي فندق لمعرفة موقعه وطريقة الوصول للحرم وخيارات الغرف.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href={waLink("السلام عليكم، أرغب في معرفة الفنادق المتاحة حالياً ضمن برامج العمرة من الرياض لدى مقصد الحرمين.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-8 py-3.5 rounded-full bg-[var(--gold)] text-[var(--emerald-deep)] font-bold transition-all hover:brightness-110"
              >
                <WhatsAppIcon className="w-4 h-4" />
                اسأل عن الفندق المتاح لموعدك
              </a>
              <a
                href="/umrah-from-riyadh"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-[var(--gold)]/50 text-[var(--gold-soft)] font-semibold hover:bg-[var(--gold)]/10 transition-colors"
              >
                استعرض برامج العمرة من الرياض
              </a>
            </div>
          </div>
        </section>

        <section className="py-16 md:py-20">
          <div className="container">
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8">
              {HOTELS_CORE.map((hotel) => {
                const image = (ASSETS as unknown as Record<string, string>)[hotel.imageKey];
                return (
                  <article
                    key={hotel.slug}
                    className="group bg-white rounded-3xl overflow-hidden shadow-[0_12px_40px_rgba(11,61,46,0.08)] border border-[var(--gold)]/15 flex flex-col transition-all duration-300 hover:-translate-y-1.5"
                  >
                    <a href={`/hotels/${hotel.slug}`} className="relative block h-60 overflow-hidden bg-[var(--charcoal)]/5">
                      <img
                        src={image}
                        alt={`${hotel.name} في ${hotel.location}`}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                      />
                      <div className="absolute top-4 right-4 bg-[var(--gold)] text-[var(--emerald-deep)] text-xs font-bold px-3 py-1.5 rounded-full shadow-lg flex items-center gap-1">
                        <Star className="w-3 h-3 fill-current" />
                        {hotel.tag}
                      </div>
                    </a>

                    <div className="p-6 flex flex-col flex-1">
                      <h2 className="text-xl font-bold text-[var(--emerald-deep)] mb-1">
                        <a href={`/hotels/${hotel.slug}`} className="hover:text-[var(--gold)] transition-colors">
                          {hotel.name}
                        </a>
                      </h2>
                      <p className="flex items-center gap-1.5 text-[var(--charcoal)]/65 text-sm mb-4">
                        <MapPin className="w-4 h-4 text-[var(--gold)] shrink-0" />
                        {hotel.location}
                      </p>

                      <ul className="space-y-2.5 mb-6 flex-1">
                        {hotel.features.slice(0, 3).map((feature) => (
                          <li key={feature} className="flex items-start gap-2.5 text-sm text-[var(--charcoal)]/80">
                            <CheckCircle2 className="w-4 h-4 text-[var(--gold)] shrink-0 mt-0.5" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="space-y-2.5">
                        <a
                          href={`/hotels/${hotel.slug}`}
                          className="w-full inline-flex justify-center items-center gap-2 py-3 px-5 rounded-xl bg-[var(--emerald-deep)] text-[var(--gold-soft)] font-bold text-sm transition-all hover:bg-[var(--charcoal)]"
                        >
                          عرض تفاصيل الفندق
                          <ArrowLeft className="w-4 h-4" />
                        </a>
                        <a
                          href={waLink(`السلام عليكم، أرغب في معرفة توفر ${hotel.name} ضمن برنامج عمرة من الرياض لدى مقصد الحرمين.`)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full inline-flex justify-center items-center gap-2 py-2.5 px-5 rounded-xl border border-[var(--gold)]/40 text-[var(--emerald-deep)] font-semibold text-sm hover:bg-[var(--gold)]/10 transition-colors"
                        >
                          <WhatsAppIcon className="w-4 h-4 text-[#25D366]" />
                          اسأل عبر واتساب
                        </a>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <FloatingWhatsApp />
      <MobileCtaBar />
    </div>
  );
}
