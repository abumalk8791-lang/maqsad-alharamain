/**
 * صفحة فندق — تفاصيل الفندق ضمن برامج العمرة من الرياض.
 */
import Header from "@/components/landing/Header";
import Footer from "@/components/landing/Footer";
import FloatingWhatsApp from "@/components/landing/FloatingWhatsApp";
import MobileCtaBar from "@/components/landing/MobileCtaBar";
import WhatsAppIcon from "@/components/landing/WhatsAppIcon";
import NotFound from "@/pages/NotFound";
import { ASSETS, waLink } from "@/lib/brand";
import { HOTELS_CORE, hotelBySlug } from "@/data/hotels-core";
import { CheckCircle2, MapPin, Star } from "lucide-react";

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
            <nav aria-label="مسار الصفحة" className="text-[var(--ivory)]/50 text-xs mb-6">
              <a href="/" className="hover:text-[var(--gold-soft)] transition-colors">الرئيسية</a>
              <span className="mx-2">/</span>
              <a href="/#hotels" className="hover:text-[var(--gold-soft)] transition-colors">الفنادق</a>
              <span className="mx-2">/</span>
              <span className="text-[var(--gold-soft)]">{hotel.name}</span>
            </nav>
            <div className="flex items-center gap-2 text-[var(--gold)] text-xs font-bold mb-4">
              <Star className="w-3.5 h-3.5 fill-current" />
              {hotel.tag}
            </div>
            <h1 className="text-3xl md:text-5xl font-bold text-[var(--ivory)] leading-[1.3]">{hotel.name}</h1>
            <p className="mt-4 flex items-center gap-2 text-[var(--ivory)]/70">
              <MapPin className="w-4 h-4 text-[var(--gold)]" />
              {hotel.location}
            </p>
          </div>
        </section>

        <section className="py-14 md:py-16">
          <div className="container grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
            <figure className="relative rounded-3xl overflow-hidden h-[300px] md:h-[420px] shadow-[0_24px_64px_rgba(11,61,46,0.18)]">
              <img src={image} alt={`${hotel.name} ضمن خيارات الإقامة في برامج العمرة من الرياض`} loading="lazy" className="w-full h-full object-cover" />
              <div className="absolute inset-0 ring-1 ring-inset ring-[var(--gold)]/30 rounded-3xl pointer-events-none" />
            </figure>
            <div>
              <h2 className="text-2xl font-bold text-[var(--emerald-deep)]">عن الإقامة في {hotel.name}</h2>
              <p className="mt-5 text-base leading-loose text-[var(--charcoal)]/80">{hotel.blurb}</p>
              <ul className="mt-6 space-y-3">
                {hotel.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm text-[var(--charcoal)]/85">
                    <CheckCircle2 className="w-4 h-4 text-[var(--gold)] shrink-0 mt-0.5" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href={waLink(waMsg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 px-8 py-3.5 rounded-full bg-[var(--gold)] text-[var(--emerald-deep)] font-bold transition-all hover:brightness-110 active:scale-95"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  اسأل عن توفر الفندق
                </a>
                <a
                  href="/contact"
                  className="inline-flex items-center px-8 py-3.5 rounded-full border border-[var(--gold)]/40 text-[var(--emerald-deep)] font-semibold transition-all hover:bg-[var(--gold)]/10"
                >
                  نموذج الاستفسار
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="py-14 bg-white">
          <div className="container">
            <h2 className="text-xl font-bold text-[var(--emerald-deep)] mb-6">فنادق أخرى ضمن برامجنا</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {others.map((h) => (
                <a
                  key={h.slug}
                  href={`/hotels/${h.slug}`}
                  className="group bg-[var(--ivory)] rounded-2xl overflow-hidden border border-[var(--gold)]/15 transition-all hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="h-40 overflow-hidden bg-[var(--charcoal)]/5">
                    <img src={(ASSETS as unknown as Record<string, string>)[h.imageKey]} alt={h.name} loading="lazy" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                  </div>
                  <div className="p-4">
                    <h3 className="font-bold text-[var(--emerald-deep)] text-sm">{h.name}</h3>
                    <p className="mt-1 text-xs text-[var(--charcoal)]/60">{h.location}</p>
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
