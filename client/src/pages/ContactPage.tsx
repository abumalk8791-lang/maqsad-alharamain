/**
 * صفحة تواصل معنا — نموذج استفسار + قنوات التواصل.
 */
import Header from "@/components/landing/Header";
import Footer from "@/components/landing/Footer";
import FloatingWhatsApp from "@/components/landing/FloatingWhatsApp";
import MobileCtaBar from "@/components/landing/MobileCtaBar";
import WhatsAppIcon from "@/components/landing/WhatsAppIcon";
import InquiryForm from "@/components/InquiryForm";
import { ASSETS, GOOGLE_MAPS_URL, PHONE_DISPLAY, PHONE_TEL, waLink } from "@/lib/brand";
import { MapPin, Phone } from "lucide-react";

export default function ContactPage() {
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
              <span className="text-[var(--gold-soft)]">تواصل معنا</span>
            </nav>
            <span className="kicker">نرد على استفسارك</span>
            <h1 className="mt-4 text-3xl md:text-5xl font-bold text-[var(--ivory)] leading-[1.3]">تواصل معنا</h1>
            <p className="mt-5 text-[var(--ivory)]/75 text-base md:text-lg leading-loose max-w-2xl font-light">
              املأ النموذج أو راسلنا مباشرة عبر واتساب على الرقم الموحد، ونرتب لك برنامجك: الوجهة والسكن والموعد والسعر.
            </p>
          </div>
        </section>

        <section className="py-16 md:py-20">
          <div className="container grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
            <div className="lg:col-span-2">
              <h2 className="text-2xl font-bold text-[var(--emerald-deep)] mb-6">نموذج الاستفسار</h2>
              <InquiryForm />
            </div>
            <aside className="bg-white rounded-2xl border border-[var(--sand)] p-6 md:p-8">
              <h2 className="text-lg font-bold text-[var(--emerald-deep)] mb-6">قنوات التواصل</h2>
              <ul className="space-y-4">
                <li>
                  <a href={`tel:${PHONE_TEL}`} className="flex items-center gap-3 text-[var(--charcoal)]/85 hover:text-[var(--emerald-deep)] font-semibold transition-colors">
                    <Phone className="w-4 h-4 text-[var(--gold)]" />
                    <span dir="ltr">{PHONE_DISPLAY.primary}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={GOOGLE_MAPS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-[var(--charcoal)]/80 hover:text-[var(--emerald-deep)] text-sm transition-colors"
                  >
                    <MapPin className="w-4 h-4 text-[var(--gold)] shrink-0" />
                    <span>مقصد الحرمين للعمرة — خرائط جوجل (الرياض)</span>
                  </a>
                </li>
                <li>
                  <a
                    href={waLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 mt-2 px-5 py-2.5 rounded-full border border-[var(--gold)]/40 text-[var(--emerald-deep)] text-sm font-semibold hover:bg-[var(--gold)]/10 transition-colors"
                  >
                    <WhatsAppIcon className="w-4 h-4 text-[#25D366]" />
                    تواصل عبر واتساب
                  </a>
                </li>
              </ul>
              <div className="mt-8 pt-6 border-t border-[var(--sand)]">
                <h3 className="text-sm font-bold text-[var(--emerald-deep)] mb-3">معلومات تسرّع الرد</h3>
                <ul className="space-y-2 text-xs text-[var(--charcoal)]/70 leading-relaxed">
                  <li>• الوجهة: مكة فقط أم مكة والمدينة</li>
                  <li>• المدة: 3 أو 5 أو 7 أيام</li>
                  <li>• عدد المسافرين وأعمار الأطفال</li>
                  <li>• إن كان معكم كبار سن</li>
                </ul>
              </div>
            </aside>
          </div>
        </section>
      </main>
      <Footer />
      <FloatingWhatsApp />
      <MobileCtaBar />
    </div>
  );
}
