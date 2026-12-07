/**
 * Royal Serenity — hook للكشف الهادئ عند التمرير.
 *
 * بعد التصيير المسبق (prerender) يصل HTML وفيه عناصر .reveal مخفية،
 * فأصبح ظهور المحتوى معتمدًا على أن يرتبط الـIntersectionObserver
 * بنفس عناصر DOM هذه. لو أعاد React إنشاء العناصر أثناء الـhydration
 * أو تأخر تحميل الحزمة، تبقى الأقسام مخفية للأبد (شاشات فاضية).
 *
 * الحل: فحص دوري يكشف فورًا أي عنصر وصل إلى الشاشة أو مرّ فوقها،
 * ويعيد ربط العناصر الجديدة بالمراقب — فلا يبقى محتوى مخفيًا أبدًا.
 */
import { useEffect } from "react";

export function useRevealOnScroll() {
  useEffect(() => {
    const observed = new WeakSet<Element>();

    const observer =
      "IntersectionObserver" in window
        ? new IntersectionObserver(
            (entries) => {
              entries.forEach((entry) => {
                if (entry.isIntersecting) {
                  entry.target.classList.add("revealed");
                  observer.unobserve(entry.target);
                }
              });
            },
            { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
          )
        : null;

    const scan = () => {
      const pending = document.querySelectorAll<HTMLElement>(".reveal:not(.revealed)");
      pending.forEach((el) => {
        const rect = el.getBoundingClientRect();
        // أي عنصر داخل الشاشة أو فوقها يظهر فورًا — لا يُترك محتوى مخفيًا
        if (rect.top < window.innerHeight * 0.95) {
          el.classList.add("revealed");
          if (observer) observer.unobserve(el);
        } else if (observer && !observed.has(el)) {
          observed.add(el);
          observer.observe(el);
        }
      });
      return pending.length;
    };

    scan();
    const interval = window.setInterval(() => {
      if (scan() === 0) window.clearInterval(interval);
    }, 500);

    return () => {
      window.clearInterval(interval);
      if (observer) observer.disconnect();
    };
  }, []);
}
