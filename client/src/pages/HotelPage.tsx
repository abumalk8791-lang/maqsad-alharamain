/**
 * صفحة فندق — تفاصيل الفندق (الحي، الوصول للحرم، أنواع الغرف، الأسئلة الشائعة)
 * وربطها ببرامج العمرة من الرياض لدى مقصد الحرمين.
 */
import Header from "@/components/landing/Header";
import Footer from "@/components/landing/Footer";
import FloatingWhatsApp from "@/components/landing/FloatingWhatsApp";
import MobileCtaBar from "@/components/landing/MobileCtaBar";
import WhatsAppIcon from "@/components/landing/WhatsAppIcon";
import NotFound from "@/pages/NotFound";
import { ASSETS, PHONE_DISPLAY, PHONE_TEL, waLink } from "@/lib/brand";
import { HOTELS_CORE, hotelBySlug } from "@/data/hotels-core";
import { BedDouble, Bus, CheckCircle2, MapPin, Navigation, Phone, Star } from "lucide-react";

export default function HotelPage({ slug }: { slug: string }) {
  const hotel = hotelBySlug(slug);
  if (!hotel) return <NotFound />;

  const image = (ASSETS as unknown as Record<string, string>)[hotel.imageKey];
  const others = HOTELS_CORE.filter((h) => h.slug !== hotel.slug).slice(0, 4);
  const waMsg = `السلام عليكم، أرغب في معرفة توفر ${hotel.name} ضمن برنامج عمرة من الرياض لدى مقصد الحرمين.`;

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
            <nav aria-label="مسار الصفحة" className="text-[var(--ivory)]/55 text-xs mb-6">
              <a href="/" className="hover:text-[var(--gold-soft)] transition-colors">الرئيسية</a>
              <span className="mx-2">/</span>
              <a href="/hotels" className="hover:text-[var(--gold-soft)] transition-colors">فنادق مكة</a>
              <span className="mx-2">/</span>
              <span className="text-[var(--gold-soft)]">{hotel.name}</span>
            </nav>
            <div className="flex items-center gap-2 text-[var(--gold)] text-xs font-bold mb-4">
              <Star className="w-3.5 h-3.5 fill-current" />
              {hotel.tag}
            </div>
            <h1 className="text-3xl md:text-5xl font-bold text-[var(--ivory)] leading-[1.3]">{hotel.name}</h1>
            <p className="mt-4 flex items-center gap-2 text-[var(--ivory)]/75">
              <MapPin className="w-4 h-4 text-[var(--gold)] shrink-0" />
              {hotel.location}
            </p>
          </div>
        </section>

        {/* تفاصيل الفندق والصورة */}
        <section className="py-14 md:py-16">
          <div className="container grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
            <figure className="relative rounded-3xl overflow-hidden h-[300px] md:h-[420px] shadow-[0_24px_64px_rgba(11,61,46,0.18)]">
              <img
                src={image}
                alt={`${hotel.name} في ${hotel.location} ضمن برامج العمرة من الرياض`}
                loading="lazy"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 ring-1 ring-inset ring-[var(--gold)]/30 rounded-3xl pointer-events-none" />
            </figure>

            <div>
              <h2 className="text-2xl font-bold text-[var(--emerald-deep)]">عن الإقامة في {hotel.name}</h2>
              <p className="mt-5 text-base leading-loose text-[var(--charcoal)]/85">{hotel.blurb}</p>

              {/* بطاقات الحقائق المؤكدة */}
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="bg-white rounded-2xl border border-[var(--gold)]/20 p-4">
                  <div className="flex items-center gap-2 text-xs font-bold text-[var(--gold)] mb-1.5">
                    <MapPin className="w-4 h-4" />
                    الحي والشارع
                  </div>
                  <p className="text-sm text-[var(--charcoal)]/85 leading-relaxed">{hotel.districtAndStreet}</p>
                </div>

                <div className="bg-white rounded-2xl border border-[var(--gold)]/20 p-4">
                  <div className="flex items-center gap-2 text-xs font-bold text-[var(--gold)] mb-1.5">
                    <Navigation className="w-4 h-4" />
                    الوصول للحرم
                  </div>
                  <p className="text-sm text-[var(--charcoal)]/85 leading-relaxed">{hotel.haramAccess}</p>
                </div>

                <div className="bg-white rounded-2xl border border-[var(--gold)]/20 p-4 sm:col-span-2">
                  <div className="flex items-center gap-2 text-xs font-bold text-[var(--gold)] mb-1.5">
                    <BedDouble className="w-4 h-4" />
                    أنواع الغرف المتاحة
                  </div>
                  <p className="text-sm text-[var(--charcoal)]/85 leading-relaxed">{hotel.roomTypes}</p>
                </div>
              </div>

              <ul className="mt-6 space-y-2.5">
                {hotel.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm text-[var(--charcoal)]/85">
                    <CheckCircle2 className="w-4 h-4 text-[var(--gold)] shrink-0 mt-0.5" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={waLink(waMsg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[var(--gold)] text-[var(--emerald-deep)] font-bold transition-all hover:brightness-110 active:scale-95"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  اسأل عن توفر الفندق
                </a>
                <a
                  href={`tel:${PHONE_TEL}`}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-[var(--emerald-deep)]/30 text-[var(--emerald-deep)] font-semibold hover:bg-[var(--emerald-deep)]/5 transition-colors"
                >
                  <Phone className="w-4 h-4 text-[var(--gold)]" />
                  <span dir="ltr">{PHONE_DISPLAY.primary}</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ربط الفندق ببرامج العمرة */}
        <section className="py-12 bg-white border-y border-[var(--gold)]/15">
          <div className="container max-w-4xl">
            <div className="bg-[var(--ivory)] rounded-2xl border border-[var(--gold)]/25 p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div>
                <div className="flex items-center gap-2 text-xs font-bold text-[var(--gold)] mb-2">
                  <Bus className="w-4 h-4" />
                  احجز الفندق ضمن باقة عمرة كاملة من الرياض
                </div>
                <h2 className="text-xl font-bold text-[var(--emerald-deep)]">
                  رحلات يومية طوال الأسبوع — وعروض تبدأ من 99 ريال للعزاب
                </h2>
                <p className="mt-2 text-sm text-[var(--charcoal)]/75 leading-relaxed">
                  برامج 3 و5 و7 أيام تشمل النقل بالحافلات والإقامة الفندقية، مع أسعار خاصة للعوائل ورحلات VIP كل اثنين وخميس.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 shrink-0">
                <a
                  href="/umrah-from-riyadh"
                  className="px-6 py-3 rounded-full bg-[var(--emerald-deep)] text-[var(--gold-soft)] text-sm font-bold hover:bg-[var(--charcoal)] transition-colors"
                >
                  برامج العمرة من الرياض
                </a>
                <a
                  href="/umrah-by-bus"
                  className="px-6 py-3 rounded-full border border-[var(--emerald-deep)]/30 text-[var(--emerald-deep)] text-sm font-semibold hover:bg-[var(--emerald-deep)]/5 transition-colors"
                >
                  العمرة بالباص
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* الأسئلة الشائعة عن الفندق */}
        <section className="py-14 bg-[var(--ivory)]">
          <div className="container max-w-4xl">
            <h2 className="text-2xl font-bold text-[var(--emerald-deep)] mb-6">
              أسئلة شائعة عن {hotel.name}
            </h2>
            <div className="space-y-4">
              {hotel.faqs.map((faq) => (
                <details
                  key={faq.q}
                  open
                  className="bg-white rounded-2xl border border-[var(--gold)]/20 p-5"
                >
                  <summary className="font-bold text-[var(--emerald-deep)] cursor-pointer text-base">
                    {faq.q}
                  </summary>
                  <p className="mt-3 text-sm md:text-base text-[var(--charcoal)]/80 leading-relaxed">
                    {faq.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* فنادق أخرى */}
        <section className="py-14 bg-white">
          <div className="container">
            <div className="flex items-center justify-between gap-4 mb-6">
              <h2 className="text-xl font-bold text-[var(--emerald-deep)]">فنادق أخرى ضمن برامجنا</h2>
              <a href="/hotels" className="text-sm font-semibold text-[var(--gold)] hover:underline">
                عرض كل الفنادق ←
              </a>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {others.map((h) => (
                <a
                  key={h.slug}
                  href={`/hotels/${h.slug}`}
                  className="group bg-[var(--ivory)] rounded-2xl overflow-hidden border border-[var(--gold)]/15 transition-all hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="h-40 overflow-hidden bg-[var(--charcoal)]/5">
                    <img
                      src={(ASSETS as unknown as Record<string, string>)[h.imageKey]}
                      alt={h.name}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-bold text-[var(--emerald-deep)] text-sm">{h.name}</h3>
                    <p className="mt-1 text-xs text-[var(--charcoal)]/65">{h.location}</p>
                  </div>
                </a>
              ))}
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
