/**
 * نموذج استفسار — يجهّز رسالة واتساب مفصلة (بدون backend).
 */
import { useState } from "react";
import { waLink } from "@/lib/brand";
import WhatsAppIcon from "@/components/landing/WhatsAppIcon";

const DESTINATIONS = ["مكة المكرمة", "مكة والمدينة", "المدينة المنورة", "غير محدد بعد"];
const DURATIONS = ["3 أيام", "5 أيام", "7 أيام", "غير محدد بعد"];

export default function InquiryForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [destination, setDestination] = useState(DESTINATIONS[0]);
  const [duration, setDuration] = useState(DURATIONS[0]);
  const [travelers, setTravelers] = useState("1");
  const [month, setMonth] = useState("");
  const [notes, setNotes] = useState("");

  const fieldCls =
    "w-full bg-transparent border-0 border-b border-[var(--sand)] focus:border-[var(--gold)] focus:ring-0 focus:outline-none py-2 text-[var(--charcoal)] font-medium text-base";
  const labelCls = "block text-xs text-[var(--charcoal)]/60 mb-1 font-medium";

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = [
      "السلام عليكم ورحمة الله وبركاته،",
      "أود الاستفسار عن برنامج عمرة من الرياض لدى مقصد الحرمين، وهذه تفاصيل طلبي:",
      name ? `• الاسم: ${name}` : "",
      phone ? `• الجوال: ${phone}` : "",
      `• الوجهة: من الرياض إلى ${destination}`,
      `• المدة: ${duration}`,
      `• عدد المسافرين: ${travelers}`,
      month ? `• الموعد المفضل: ${month}` : "• الموعد المفضل: لم يُحدَّد بعد",
      notes ? `• ملاحظات: ${notes}` : "",
      "أرجو تزويدي بالبرنامج المتاح والسكن والسعر الحالي وطريقة الحجز.",
      "وشكراً لكم.",
    ]
      .filter(Boolean)
      .join("\n");
    window.open(waLink(msg), "_blank");
  };

  return (
    <form onSubmit={submit} className="bg-white rounded-2xl shadow-[0_24px_64px_rgba(11,61,46,0.12)] border border-[var(--sand)] p-6 md:p-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label htmlFor="inq-name" className={labelCls}>الاسم</label>
          <input id="inq-name" type="text" value={name} onChange={(e) => setName(e.target.value)} className={fieldCls} placeholder="اسمك الكريم" />
        </div>
        <div>
          <label htmlFor="inq-phone" className={labelCls}>رقم الجوال</label>
          <input id="inq-phone" type="tel" dir="ltr" value={phone} onChange={(e) => setPhone(e.target.value)} className={`${fieldCls} text-right`} placeholder="05xxxxxxxx" />
        </div>
        <div>
          <label htmlFor="inq-dest" className={labelCls}>الوجهة</label>
          <select id="inq-dest" value={destination} onChange={(e) => setDestination(e.target.value)} className={fieldCls}>
            {DESTINATIONS.map((d) => (<option key={d} value={d}>{d}</option>))}
          </select>
        </div>
        <div>
          <label htmlFor="inq-duration" className={labelCls}>المدة</label>
          <select id="inq-duration" value={duration} onChange={(e) => setDuration(e.target.value)} className={fieldCls}>
            {DURATIONS.map((d) => (<option key={d} value={d}>{d}</option>))}
          </select>
        </div>
        <div>
          <label htmlFor="inq-travelers" className={labelCls}>عدد المسافرين</label>
          <input id="inq-travelers" type="number" min="1" max="60" value={travelers} onChange={(e) => setTravelers(e.target.value)} className={fieldCls} />
        </div>
        <div>
          <label htmlFor="inq-month" className={labelCls}>الموعد المفضل</label>
          <input id="inq-month" type="text" value={month} onChange={(e) => setMonth(e.target.value)} className={fieldCls} placeholder="مثال: منتصف رمضان" />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="inq-notes" className={labelCls}>ملاحظات (اختياري)</label>
          <textarea id="inq-notes" rows={3} value={notes} onChange={(e) => setNotes(e.target.value)} className={`${fieldCls} resize-none`} placeholder="كبار سن، أطفال، برنامج VIP..." />
        </div>
      </div>
      <button
        type="submit"
        className="mt-8 w-full inline-flex justify-center items-center gap-3 py-4 px-6 rounded-xl bg-[var(--emerald-deep)] text-[var(--gold-soft)] font-bold transition-all hover:bg-[var(--charcoal)] hover:shadow-lg active:scale-95"
      >
        <WhatsAppIcon className="w-5 h-5" />
        أرسل الاستفسار عبر واتساب
      </button>
      <p className="mt-4 text-center text-xs text-[var(--charcoal)]/50">
        يفتح الزر واتساب برسالة جاهزة تتضمن تفاصيل طلبك، ويمكنك تعديلها قبل الإرسال.
      </p>
    </form>
  );
}
