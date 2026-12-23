import Header from "@/components/landing/Header";
import Footer from "@/components/landing/Footer";
import FloatingWhatsApp from "@/components/landing/FloatingWhatsApp";
import MobileCtaBar from "@/components/landing/MobileCtaBar";
import WhatsAppIcon from "@/components/landing/WhatsAppIcon";
import { ASSETS, waLink } from "@/lib/brand";
import { Home, Building2, Compass, PhoneCall } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[var(--ivory)] flex flex-col">
      <Header />
      <main className="flex-1">
        <section className="relative pt-36 pb-20 bg-[var(--emerald-deep)] overflow-hidden text-center">
          <div
            className="absolute inset-0 opacity-[0.06] pointer-events-none"
            style={{ backgroundImage: `url(${ASSETS.pattern})`, backgroundSize: "420px" }}
          />
          <div className="container relative max-w-2xl">
            <span className="inline-block px-4 py-1.5 rounded-full bg-[var(--gold)]/20 text-[var(--gold-soft)] text-xs font-bold mb-4">
              خطأ 404
            </span>
            <h1 className="text-3xl md:text-5xl font-bold text-[var(--ivory)] leading-[1.3]">
              الصفحة غير موجودة
            </h1>
            <p className="mt-5 text-[var(--ivory)]/75 text-base md:text-lg leading-loose">
              يبدو أن الرابط الذي طلبته غير متاح أو تم نقله. يمكنك العودة للرئيسية أو استعراض برامج العمرة وفنادق مكة مباشرة.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <a
                href="/"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[var(--gold)] text-[var(--emerald-deep)] font-bold transition-all hover:brightness-110"
              >
                <Home className="w-4 h-4" />
                العودة للرئيسية
              </a>
              <a
                href={waLink("السلام عليكم، أود الاستفسار عن رحلات العمرة المتاحة من الرياض لدى مقصد الحرمين.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-[var(--gold)]/50 text-[var(--gold-soft)] font-semibold hover:bg-[var(--gold)]/10 transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4" />
                تواصل عبر واتساب
              </a>
            </div>
          </div>
        </section>

        <section className="py-14">
          <div className="container max-w-4xl">
            <h2 className="text-xl font-bold text-[var(--emerald-deep)] mb-6 text-center">
              صفحات قد تبحث عنها
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <a
                href="/umrah-from-riyadh"
                className="bg-white rounded-2xl border border-[var(--gold)]/20 p-5 hover:border-[var(--gold)] transition-colors flex items-center gap-3"
              >
                <Compass className="w-5 h-5 text-[var(--gold)] shrink-0" />
                <div>
                  <p className="font-bold text-[var(--emerald-deep)] text-sm">عمرة من الرياض</p>
                  <p className="text-xs text-[var(--charcoal)]/65 mt-0.5">البرامج والعروض والمدد المتاحة</p>
                </div>
              </a>
              <a
                href="/hotels"
                className="bg-white rounded-2xl border border-[var(--gold)]/20 p-5 hover:border-[var(--gold)] transition-colors flex items-center gap-3"
              >
                <Building2 className="w-5 h-5 text-[var(--gold)] shrink-0" />
                <div>
                  <p className="font-bold text-[var(--emerald-deep)] text-sm">فنادق مكة</p>
                  <p className="text-xs text-[var(--charcoal)]/65 mt-0.5">دليل الفنادق والوصول للحرم</p>
                </div>
              </a>
              <a
                href="/contact"
                className="bg-white rounded-2xl border border-[var(--gold)]/20 p-5 hover:border-[var(--gold)] transition-colors flex items-center gap-3"
              >
                <PhoneCall className="w-5 h-5 text-[var(--gold)] shrink-0" />
                <div>
                  <p className="font-bold text-[var(--emerald-deep)] text-sm">تواصل معنا</p>
                  <p className="text-xs text-[var(--charcoal)]/65 mt-0.5">اتصل أو أرسل استفسارك مباشرة</p>
                </div>
              </a>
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
