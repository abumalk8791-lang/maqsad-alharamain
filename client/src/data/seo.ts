/**
 * بيانات SEO لكل مسار — ملف مستقل (بلا صور ولا aliases)
 * حتى يستورده سكربت الـprerender مباشرة.
 */
import { HOTELS_CORE } from "./hotels-core";
import { KEYWORD_PAGES } from "./keyword-pages";

export const SITE_URL = "https://www.maqsadalhramein.com";
export const SITE_NAME = "مقصد الحرمين";
export const DEFAULT_OG_IMAGE = `${SITE_URL}/assets/maqsad-hero-makkah_72ae596d-y57YYnrQ.jpg`;

export const BUSINESS_JSONLD = {
  "@context": "https://schema.org",
  "@type": "TravelAgency",
  "@id": `${SITE_URL}/#business`,
  name: "مقصد الحرمين للعمرة والزيارة",
  alternateName: "Maqsad Alharamain",
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/maqsad-logo_2fe7c87d.png`,
  image: DEFAULT_OG_IMAGE,
  description: "مقصد الحرمين يقدم برامج عمرة من الرياض إلى مكة والمدينة تشمل النقل بالحافلات والإقامة الفندقية، مع توضيح تفاصيل البرنامج المتاحة قبل الحجز.",
  telephone: "+966541739626",
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+966541739626",
    contactType: "customer service",
    availableLanguage: ["Arabic"],
  },
  address: { "@type": "PostalAddress", addressLocality: "الرياض", addressCountry: "SA" },
  areaServed: { "@type": "City", name: "الرياض" },
};

export interface RouteSeo {
  path: string;
  title: string;
  description: string;
  ogImage?: string;
  jsonLd?: Record<string, unknown>[];
  priority: number;
  changefreq: string;
}

function breadcrumb(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${SITE_URL}${it.path}`,
    })),
  };
}

function faqJsonLd(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

const KEYWORD_META: Record<string, { title: string; description: string }> = {
  "umrah-from-riyadh": {
    title: "عمرة من الرياض | برامج 3 و5 و7 أيام بالحافلات — مقصد الحرمين",
    description: "برامج عمرة من الرياض إلى مكة والمدينة بالحافلات الحديثة مع إقامة فندقية ومدد 3 أو 5 أو 7 أيام. تبدأ الأسعار من 99 ريالًا للفرد. اسأل عن المواعيد المتاحة عبر واتساب.",
  },
  "umrah-ramadan": {
    title: "عمرة رمضان من الرياض | خطط مبكرًا لموسم رمضان — مقصد الحرمين",
    description: "رحلات عمرة رمضان من الرياض بالحافلات مع إقامة فندقية في مكة. التوفر في رمضان يتغير بسرعة، تواصل مبكرًا لتأكيد موعدك وفندقك.",
  },
  "umrah-by-bus": {
    title: "العمرة بالباص من الرياض | نقل حديث وإقامة فندقية — مقصد الحرمين",
    description: "عمرة بالباص من الرياض: حافلات حديثة، مواقف راحة في الطريق، إقامة فندقية في مكة، ومدد 3 أو 5 أو 7 أيام. اسأل عن المواعيد والسعر الحالي.",
  },
  "madinah-ziyarah": {
    title: "زيارة المدينة المنورة من الرياض | برامج العمرة والزيارة — مقصد الحرمين",
    description: "برامج من الرياض تجمع العمرة في مكة وزيارة المدينة المنورة، بالحافلات مع إقامة فندقية. اسأل عن برامج مكة والمدينة المتاحة.",
  },
};

export const SEO_ROUTES: Record<string, RouteSeo> = {};

SEO_ROUTES["/"] = {
  path: "/",
  title: "عمرة من الرياض إلى مكة والمدينة | مقصد الحرمين",
  description: "برامج عمرة من الرياض إلى مكة والمدينة تشمل النقل بالحافلات والإقامة الفندقية. اسأل عن باقات 3 أو 5 أو 7 أيام، والفندق والموعد المتاحين قبل الحجز.",
  priority: 1.0,
  changefreq: "weekly",
  jsonLd: undefined, // الصفحة الرئيسية تحتفظ بكتل JSON-LD الموجودة في القالب
};

for (const [slug, page] of Object.entries(KEYWORD_PAGES)) {
  const path = `/${slug}`;
  SEO_ROUTES[path] = {
    path,
    title: KEYWORD_META[slug].title,
    description: KEYWORD_META[slug].description,
    priority: 0.8,
    changefreq: "weekly",
    jsonLd: [
      BUSINESS_JSONLD,
      breadcrumb([
        { name: "الرئيسية", path: "/" },
        { name: page.h1, path },
      ]),
      faqJsonLd(page.faqs),
    ],
  };
}

for (const hotel of HOTELS_CORE) {
  const path = `/hotels/${hotel.slug}`;
  SEO_ROUTES[path] = {
    path,
    title: `${hotel.name} | فنادق برامج العمرة من الرياض — مقصد الحرمين`,
    description: `${hotel.name} في ${hotel.location}، ضمن خيارات الإقامة في برامج العمرة من الرياض لدى مقصد الحرمين. اسأل عن التوفر وتفاصيل الإقامة قبل الحجز.`,
    priority: 0.6,
    changefreq: "monthly",
    jsonLd: [
      breadcrumb([
        { name: "الرئيسية", path: "/" },
        { name: "الفنادق", path: "/#hotels" },
        { name: hotel.name, path },
      ]),
      {
        "@context": "https://schema.org",
        "@type": "LodgingBusiness",
        name: hotel.name,
        address: { "@type": "PostalAddress", addressLocality: hotel.city, addressCountry: "SA" },
      },
    ],
  };
}

SEO_ROUTES["/contact"] = {
  path: "/contact",
  title: "تواصل معنا | احجز عمرتك من الرياض — مقصد الحرمين",
  description: "تواصل مع مقصد الحرمين عبر واتساب أو الهاتف أو نموذج الاستفسار لحجز برنامج العمرة من الرياض: الوجهة والمدة وعدد المسافرين والسعر الحالي.",
  priority: 0.7,
  changefreq: "monthly",
  jsonLd: [
    BUSINESS_JSONLD,
    breadcrumb([
      { name: "الرئيسية", path: "/" },
      { name: "تواصل معنا", path: "/contact" },
    ]),
  ],
};

export const ROUTE_PATHS = Object.keys(SEO_ROUTES);

export function buildSitemapXml(lastmod: string): string {
  const urls = ROUTE_PATHS.map((p) => {
    const r = SEO_ROUTES[p];
    return `  <url>\n    <loc>${SITE_URL}${p === "/" ? "/" : p}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>${r.changefreq}</changefreq>\n    <priority>${r.priority.toFixed(1)}</priority>\n  </url>`;
  });
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`;
}
