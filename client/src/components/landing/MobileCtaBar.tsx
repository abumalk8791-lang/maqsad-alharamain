/**
 * شريط إجراءات سفلي ثابت للهاتف: اتصال / واتساب / نموذج استفسار.
 * يظهر بعد تمرير بسيط، ويستبدل الأزرار العائمة على الشاشات الصغيرة
 * حتى تكون أزرار التواصل أوضح وأسهل وصولًا بالإبهام.
 */
import { useEffect, useState } from "react";
import { waLink, PHONE_DISPLAY } from "@/lib/brand";
import WhatsAppIcon from "./WhatsAppIcon";
import { Phone, ClipboardList } from "lucide-react";

const PHONE_TEL = "+966541739626";

export default function MobileCtaBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 320);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`fixed bottom-0 inset-x-0 z-50 lg:hidden transition-transform duration-300 ${
        visible ? "translate-y-0" : "translate-y-full"
      }`}
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <div className="mx-3 mb-3 grid grid-cols-3 gap-1 rounded-2xl bg-[var(--emerald-deep)]/95 backdrop-blur-md border border-[var(--gold)]/30 shadow-[0_12px_32px_rgba(11,61,46,0.5)] overflow-hidden">
        <a
          href={`tel:${PHONE_TEL}`}
          aria-label={`اتصل بنا على ${PHONE_DISPLAY.primary}`}
          className="flex flex-col items-center justify-center gap-1 py-3 text-[var(--ivory)]/90 active:bg-white/10 transition-colors"
        >
          <Phone className="w-5 h-5 text-[var(--gold)]" />
          <span className="text-[0.7rem] font-semibold">اتصال</span>
        </a>
        <a
          href={waLink()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="تواصل عبر واتساب"
          className="flex flex-col items-center justify-center gap-1 py-3 text-[var(--ivory)]/90 active:bg-white/10 transition-colors border-x border-white/10"
        >
          <WhatsAppIcon className="w-5 h-5 text-[#25D366]" />
          <span className="text-[0.7rem] font-semibold">واتساب</span>
        </a>
        <a
          href="/contact"
          aria-label="املأ نموذج الاستفسار"
          className="flex flex-col items-center justify-center gap-1 py-3 text-[var(--ivory)]/90 active:bg-white/10 transition-colors"
        >
          <ClipboardList className="w-5 h-5 text-[var(--gold)]" />
          <span className="text-[0.7rem] font-semibold">استفسار</span>
        </a>
      </div>
    </div>
  );
}
