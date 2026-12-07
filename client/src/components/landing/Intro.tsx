/**
 * مقدمة عن مقصد الحرمين: برامج عمرة من الرياض إلى مكة والمدينة
 */
import { ASSETS } from "@/lib/brand";

const VALUES = [
  { num: "٠١", title: "نرتبها معك من البداية", desc: "نطلعك على كل ما يشمله البرنامج ونساعدك تختار ما يناسبك." },
  { num: "٠٢", title: "انطلاق من الرياض", desc: "تصلك تفاصيل التجمع والانطلاق مبكرًا لتسافر مرتاح البال." },
  { num: "٠٣", title: "تواصل مباشر", desc: "فريقنا على واتساب يجاوبك عن السكن والنقل والمواعيد في أي وقت." },
];

export default function Intro() {
  return (
    <section className="relative py-24 md:py-32 bg-ivory-rich section-gold-edge overflow-hidden">
      <div className="pattern-drift" style={{ backgroundImage: `url(${ASSETS.pattern})` }} />
      <span className="deco-ring float-slow w-72 h-72 -top-24 -left-24 hidden md:block" />
      <span className="deco-ring w-44 h-44 bottom-10 -right-16 hidden lg:block" style={{ animationDelay: "2s" }} />
      <div className="container relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          <div className="reveal lg:col-span-7">
            <span className="kicker">تفاصيل رحلة العمرة من الرياض</span>
            <h2 className="mt-5 text-4xl md:text-6xl font-bold text-[var(--emerald-deep)] leading-[1.25]">
              من الرياض إلى مكة والمدينة
              <br />
              <span className="font-light text-[var(--charcoal)]/70">رحلة مرتبة تريح بالك</span>
            </h2>
            <p className="mt-8 text-lg md:text-xl text-[var(--charcoal)]/65 leading-loose max-w-xl font-light">
              اختر المدة والوجهة، واترك علينا ترتيب النقل والإقامة. فريقنا معك من أول رسالة حتى تعود إلى الرياض.
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-center divide-y divide-[var(--sand)]">
            {VALUES.map((value, i) => (
              <div key={value.title} className="reveal flex items-start gap-6 py-6" style={{ transitionDelay: `${i * 80}ms` }}>
                <span className="big-num text-3xl md:text-4xl mt-1">{value.num}</span>
                <div>
                  <h3 className="text-xl font-bold text-[var(--emerald-deep)]">{value.title}</h3>
                  <p className="mt-1 text-sm text-[var(--charcoal)]/60 leading-relaxed">{value.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
