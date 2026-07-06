"use client";
import { createContext, useContext, useEffect, useState } from "react";

type Lang = "en" | "ar";
interface LangCtx { lang: Lang; toggleLang: () => void; t: (k: string) => string; dir: "ltr"|"rtl"; }

const en: Record<string,string> = {
  "nav.home":"Home","nav.about":"About","nav.systems":"Systems","nav.demo":"Live Demo",
  "nav.products":"Products","nav.cases":"Case Studies","nav.contact":"Contact","nav.work":"Work With Me",
  "home.hero.title":"Building Payment Infrastructure","home.hero.title2":"for High-Volume Markets",
  "home.hero.sub":"PSP Founder · Mobile Wallet Systems · Automation Architect",
  "home.hero.cta1":"View My Systems","home.hero.cta2":"Work With Me",
  "home.metrics.txn":"Transactions / Day","home.metrics.wallets":"Active Wallets",
  "home.metrics.uptime":"System Uptime","home.metrics.clients":"Merchants Served",
  "home.what.title":"What I Build","home.what.sub":"Real money infrastructure — not demos",
  "about.title":"The Journey","about.sub":"From trading floors to payment rails — real execution at every step",
  "about.step1.year":"2018","about.step1.title":"Started in Trading",
  "about.step1.desc":"Began with Forex trading, learned financial systems from the ground up. Understood liquidity, risk, and the mechanics of money movement.",
  "about.step2.year":"2020","about.step2.title":"Discovered Payment Gaps",
  "about.step2.desc":"Noticed massive inefficiencies in MENA payment infrastructure. No proper local wallet orchestration. Manual, broken, and unscalable.",
  "about.step3.year":"2022","about.step3.title":"Built First PSP",
  "about.step3.desc":"Designed and deployed a full payment gateway from scratch. API-first, wallet-native, built for high-volume Forex and iGaming merchants.",
  "about.step4.year":"2024","about.step4.title":"Scaled to Production",
  "about.step4.desc":"Running real wallet allocation at scale. Multi-wallet pooling with hard limits. Automated verification. Real-time Slack approvals.",
  "about.mission":"Current Mission",
  "about.mission.desc":"Building the payment rails that MENA high-risk merchants actually need — not theoretical architecture, but production systems handling real money.",
  "systems.title":"Systems I Built","systems.sub":"Production infrastructure — each one handles real money",
  "systems.gateway.title":"Payment Gateway System",
  "systems.gateway.desc":"Full API-first gateway with checkout, pay, and callback endpoints. Handles merchant auth, transaction lifecycle, and wallet routing.",
  "systems.gateway.f1":"REST API (Checkout / Pay / Callback)","systems.gateway.f2":"Wallet allocation engine",
  "systems.gateway.f3":"Transaction status lifecycle","systems.gateway.f4":"Merchant authentication",
  "demo.title":"Live Payment Flow","demo.sub":"Watch a real transaction move through the system",
  "demo.step1":"Merchant API Request","demo.step2":"Wallet Allocation","demo.step3":"Customer Payment",
  "demo.step4":"Proof Upload","demo.step5":"Verification","demo.step6":"Approval",
  "demo.run":"Run Flow","demo.reset":"Reset",
  "products.title":"Products & Brands","products.sub":"The ecosystem I built and operate",
  "cases.title":"Real Experience","cases.sub":"Not case studies. Actual operational data.",
  "cases.c1.title":"Wallet Limit Management",
  "cases.c1.desc":"Built intelligent routing that respects 60k/day and 200k/month wallet limits across a pool of active wallets — zero manual intervention.",
  "cases.c2.title":"Fraud & Mismatch Handling",
  "cases.c2.desc":"OCR-based screenshot verification catches amount mismatches instantly. Slack approval flow for edge cases under 90 seconds.",
  "cases.c3.title":"High-Volume Throughput",
  "cases.c3.desc":"System processes peaks of 500+ transactions/hour. Load balanced across wallet pool with automatic failover.",
  "contact.title":"Work With Me","contact.sub":"Let's build something real together",
  "contact.name":"Your Name","contact.email":"Email Address","contact.type":"Project Type",
  "contact.message":"Tell me about your project","contact.send":"Send Message",
  "contact.type.psp":"Build a PSP","contact.type.integration":"Integration",
  "contact.type.automation":"Automation Setup","contact.type.consulting":"Consulting",
  "contact.whatsapp":"WhatsApp","contact.telegram":"Telegram"
};

const ar: Record<string,string> = {
  "nav.home":"الرئيسية","nav.about":"من أنا","nav.systems":"الأنظمة","nav.demo":"عرض مباشر",
  "nav.products":"المنتجات","nav.cases":"دراسات الحالة","nav.contact":"تواصل","nav.work":"اعمل معي",
  "home.hero.title":"بناء بنية تحتية للمدفوعات","home.hero.title2":"للأسواق ذات الحجم الكبير",
  "home.hero.sub":"مؤسس PSP · أنظمة المحافظ المحلية · مهندس أتمتة",
  "home.hero.cta1":"استعرض أنظمتي","home.hero.cta2":"اعمل معي",
  "home.metrics.txn":"معاملة / يوم","home.metrics.wallets":"محفظة نشطة",
  "home.metrics.uptime":"وقت تشغيل النظام","home.metrics.clients":"تاجر محلول",
  "home.what.title":"ماذا أبني","home.what.sub":"بنية تحتية حقيقية للمال — ليس مجرد عروض",
  "about.title":"الرحلة","about.sub":"من طوابق التداول إلى سكك الدفع — تنفيذ حقيقي في كل خطوة",
  "about.step1.year":"2018","about.step1.title":"البداية في التداول",
  "about.step1.desc":"بدأت بتداول الفوركس وتعلمت الأنظمة المالية من الصفر. فهمت السيولة والمخاطر وميكانيكية تحريك الأموال.",
  "about.step2.year":"2020","about.step2.title":"اكتشاف الفجوات في المدفوعات",
  "about.step2.desc":"لاحظت قصوراً هائلاً في بنية مدفوعات MENA. لا تنسيق سليم للمحافظ المحلية. يدوي ومكسور وغير قابل للتوسع.",
  "about.step3.year":"2022","about.step3.title":"بناء أول PSP",
  "about.step3.desc":"صممت ونشرت بوابة دفع كاملة من الصفر. API أولاً، محافظ أصلية، مبنية للتجار ذوي الحجم الكبير.",
  "about.step4.year":"2024","about.step4.title":"التوسع للإنتاج",
  "about.step4.desc":"تشغيل تخصيص محافظ حقيقي على نطاق واسع. تجميع متعدد المحافظ. تحقق آلي. موافقات Slack فورية.",
  "about.mission":"المهمة الحالية",
  "about.mission.desc":"بناء مسارات الدفع التي يحتاجها تجار المخاطر العالية في MENA — ليس بنية نظرية، بل أنظمة إنتاجية.",
  "systems.title":"الأنظمة التي بنيتها","systems.sub":"بنية تحتية للإنتاج — كل منها يتعامل مع أموال حقيقية",
  "systems.gateway.title":"نظام بوابة الدفع",
  "systems.gateway.desc":"بوابة كاملة API أولاً مع نقاط دفع وتسجيل خروج ورد فعل. تتعامل مع مصادقة التاجر ودورة حياة المعاملة.",
  "systems.gateway.f1":"REST API (دفع / سداد / استجابة)","systems.gateway.f2":"محرك تخصيص المحفظة",
  "systems.gateway.f3":"دورة حياة حالة المعاملة","systems.gateway.f4":"مصادقة التاجر",
  "demo.title":"تدفق الدفع المباشر","demo.sub":"شاهد معاملة حقيقية تمر عبر النظام",
  "demo.step1":"طلب API من التاجر","demo.step2":"تخصيص المحفظة","demo.step3":"دفع العميل",
  "demo.step4":"رفع الإثبات","demo.step5":"التحقق","demo.step6":"الموافقة",
  "demo.run":"تشغيل التدفق","demo.reset":"إعادة تعيين",
  "products.title":"المنتجات والعلامات التجارية","products.sub":"المنظومة التي بنيتها وأشغّلها",
  "cases.title":"خبرة حقيقية","cases.sub":"ليست دراسات حالة. بيانات تشغيلية فعلية.",
  "cases.c1.title":"إدارة حدود المحفظة",
  "cases.c1.desc":"بناء توجيه ذكي يحترم حدود 60 ألف/يوم و200 ألف/شهر عبر مجموعة محافظ نشطة — بدون أي تدخل يدوي.",
  "cases.c2.title":"التعامل مع الاحتيال والتناقضات",
  "cases.c2.desc":"التحقق من لقطات الشاشة بالـ OCR يكتشف تناقضات المبالغ فوراً. تدفق موافقة Slack في أقل من 90 ثانية.",
  "cases.c3.title":"إنتاجية الحجم الكبير",
  "cases.c3.desc":"يعالج النظام ذروات تصل إلى 500+ معاملة/ساعة. موزع عبر مجموعة المحافظ مع تجاوز تلقائي للفشل.",
  "contact.title":"اعمل معي","contact.sub":"لنبني شيئاً حقيقياً معاً",
  "contact.name":"اسمك","contact.email":"البريد الإلكتروني","contact.type":"نوع المشروع",
  "contact.message":"أخبرني عن مشروعك","contact.send":"إرسال الرسالة",
  "contact.type.psp":"بناء PSP","contact.type.integration":"تكامل",
  "contact.type.automation":"إعداد أتمتة","contact.type.consulting":"استشارات",
  "contact.whatsapp":"واتساب","contact.telegram":"تيليجرام"
};

const LangContext = createContext<LangCtx>({ lang:"en", toggleLang:()=>{}, t:(k)=>k, dir:"ltr" });

export function LangProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>("en");

  useEffect(() => {
    const stored = localStorage.getItem("lang") as Lang | null;
    if (stored) setLang(stored);
  }, []);

  const toggleLang = () => {
    const next = lang === "en" ? "ar" : "en";
    setLang(next);
    localStorage.setItem("lang", next);
  };

  const t = (key: string) => (lang === "en" ? en : ar)[key] ?? key;
  const dir = lang === "ar" ? "rtl" : "ltr";

  return (
    <LangContext.Provider value={{ lang, toggleLang, t, dir }}>
      <div dir={dir} lang={lang}>{children}</div>
    </LangContext.Provider>
  );
}

export const useLang = () => useContext(LangContext);
