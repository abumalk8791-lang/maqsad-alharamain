/**
 * مقارنة برامج العمرة من الرياض مع إقامة فندقية ونقل بالحافلات
 */
import { ASSETS, waLink } from "@/lib/brand";
import WhatsAppIcon from "./WhatsAppIcon";
import SectionHeading from "./SectionHeading";
import { Building2, Bus, MapPin, ShieldCheck } from "lucide-react";

interface Program {
  name: string;
  badge?: string;
  image: string;
  alt: string;
  summary: string;
  features: Array<{ icon: typeof Bus; text: string }>;
}

const PROGRAMS: Program[] = [
  {
    name: "البرنامج الاقتصادي",
    image: ASSETS.hotel1,
    alt: "فندق ضمن خيارات الإقامة لبرنامج العمرة الاقتصادي من الرياض",
    summary: "برنامج مرتب من الرياض يجمع النقل والإقامة في باقة عملية، تصلح لمن يريد عمرة واضحة التفاصيل بلا عناء.",
    features: [
      { icon: Bus, text: "نقل بالحافلات من الرياض ذهابًا وعودة" },
      { icon: Building2, text: "إقامة فندقية مريحة في مكة" },
      { icon: ShieldCheck, text: "تفاصيل التجمع والانطلاق تصلك مبكرًا" },
    ],
  },
  {
    name: "برنامج VIP",
    badge: "خيارات أعلى من الراحة",
    image: ASSETS.hotel3,
    alt: "فندق ضمن خيارات برنامج VIP للعمرة من الرياض",
    summary: "راحة أعلى وخصوصية أكبر في التنقل والإقامة، مع اهتمام خاص بأفراد العائلة من أول الطريق إلى آخره.",
    features: [
      { icon: Bus, text: "خيارات نقل أكثر راحة" },
      { icon: MapPin, text: "خيارات إقامة فندقية مميزة" },
      { icon: ShieldCheck, text: "تنسيق يراعي راحة العائلة وخصوصيتها" },
    ],
  },
];

export default function Programs() {
  return (
    <section id="programs" className="relative py-20 md:py-28 bg-sand-rich section-gold-edge overflow-hidden">
      <div
        className="pattern-drift"
        style={{ backgroundImage: `url(${ASSETS.pattern})`, animationDirection: "reverse" }}
      />
      <span className="deco-ring float-slow w-64 h-64 -bottom-28 -left-20 hidden md:block" />
      <div className="container relative">
        <SectionHeading
          kicker="عروض وباقات العمرة من الرياض"
          title="اختر الباقة التي تناسب احتياجك"
          subtitle="رحلات يومية طوال الأسبوع من الرياض — تبدأ الأسعار من 99 ريالًا للعزاب، مع أسعار خاصة للعوائل ورحلات VIP كل اثنين وخميس."
          center
        />

        {/* شريط العروض والأسعار السريعة */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto mb-10">
          <div className="bg-white rounded-2xl border border-[var(--gold)]/30 p-5 text-center shadow-sm">
            <span className="inline-block text-xs font-bold text-[var(--gold)] mb-1">عرض العزاب</span>
            <p className="text-xl font-bold text-[var(--emerald-deep)]">يبدأ من 99 ريال</p>
            <p className="text-xs text-[var(--charcoal)]/70 mt-1">نقل بالحافلات وإقامة فندقية</p>
          </div>
          <div className="bg-white rounded-2xl border border-[var(--gold)]/30 p-5 text-center shadow-sm">
            <span className="inline-block text-xs font-bold text-[var(--gold)] mb-1">عروض العوائل</span>
            <p className="text-xl font-bold text-[var(--emerald-deep)]">أسعار خاصة للعوائل</p>
            <p className="text-xs text-[var(--charcoal)]/70 mt-1">غرف عائلية وخصوصية كاملة</p>
          </div>
          <div className="bg-white rounded-2xl border border-[var(--gold)]/30 p-5 text-center shadow-sm">
            <span className="inline-block text-xs font-bold text-[var(--gold)] mb-1">رحلات VIP</span>
            <p className="text-xl font-bold text-[var(--emerald-deep)]">كل اثنين وخميس</p>
            <p className="text-xs text-[var(--charcoal)]/70 mt-1">راحة أعلى وفنادق مختارة</p>
          </div>
          <div className="bg-white rounded-2xl border border-[var(--gold)]/30 p-5 text-center shadow-sm">
            <span className="inline-block text-xs font-bold text-[var(--gold)] mb-1">مواعيد الانطلاق</span>
            <p className="text-xl font-bold text-[var(--emerald-deep)]">طوال أيام الأسبوع</p>
            <p className="text-xs text-[var(--charcoal)]/70 mt-1">برامج 3 و5 و7 أيام من الرياض</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-5xl mx-auto">
          {PROGRAMS.map((program, i) => (
            <article
              key={program.name}
              className="reveal group img-hover-scale relative rounded-3xl overflow-hidden bg-[var(--emerald-deep)] shadow-[0_16px_48px_rgba(11,61,46,0.15)] flex flex-col"
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <div className="relative h-64 overflow-hidden">
                <img src={program.image} alt={program.alt} loading="lazy" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--emerald-deep)] via-transparent to-transparent" />
                {program.badge && (
                  <span className="absolute top-4 right-4 px-4 py-1.5 rounded-full bg-[var(--gold)] text-[var(--emerald-deep)] text-xs font-bold shadow-lg">
                    {program.badge}
                  </span>
                )}
              </div>

              <div className="flex flex-col flex-1 p-6 md:p-7 -mt-6 relative">
                <h3 className="text-2xl md:text-3xl font-bold text-white">{program.name}</h3>
                <p className="mt-3 text-sm md:text-base text-white/80 leading-relaxed">{program.summary}</p>
                <ul className="mt-6 space-y-3 text-sm md:text-base text-white/80">
                  {program.features.map(({ icon: Icon, text }) => (
                    <li key={text} className="flex items-start gap-2.5">
                      <Icon className="w-5 h-5 text-[var(--gold)] shrink-0 mt-0.5" />
                      <span>{text}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href={waLink(`السلام عليكم، أرغب في الاستفسار عن ${program.name} للعمرة من الرياض لدى مقصد الحرمين.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-7 flex items-center justify-center gap-2 w-full py-3.5 rounded-full bg-[var(--gold)] text-[var(--emerald-deep)] font-bold text-sm transition-transform duration-200 hover:scale-[1.02] active:scale-95"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  اسأل عن تفاصيل الباقة
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 text-center">
          <a
            href="/umrah-from-riyadh"
            className="inline-flex items-center gap-2 px-7 py-3 rounded-full border border-[var(--emerald-deep)]/30 text-[var(--emerald-deep)] font-semibold text-sm hover:bg-[var(--emerald-deep)] hover:text-[var(--gold-soft)] transition-colors"
          >
            اطّلع على تفاصيل برامج العمرة من الرياض
          </a>
        </div>

      </div>
    </section>
  );
}
