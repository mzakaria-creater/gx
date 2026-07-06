"use client";
import { useLang } from "@/context/LangContext";
import { ExternalLink, Globe, Zap, Target, ChevronRight } from "lucide-react";

const products = [
  {
    id:"pot", icon:Target,
    name:"Pay on Target", nameAr:"باي أون تارجت",
    tagline:"Merchant Payment Gateway", taglineAr:"بوابة دفع للتجار",
    desc:"Full PSP platform for high-risk merchants. Checkout API, wallet routing, real-time dashboards, and webhook settlement.",
    descAr:"منصة PSP كاملة للتجار ذوي المخاطر العالية. API دفع، توجيه محافظ، لوحات معلومات فورية، وتسوية عبر Webhook.",
    target:"Forex · iGaming · High-Risk", targetAr:"فوركس · ألعاب · مخاطر عالية",
    stack:["Next.js","Supabase","Edge Functions","n8n"],
    grad:"from-yellow-500/15 to-yellow-600/5", border:"border-yellow-500/25",
    accent:"text-yellow-400", accentBg:"bg-yellow-500/20",
    status:"Live", statusColor:"text-green-400 bg-green-500/10 border-green-500/20"
  },
  {
    id:"goldex", icon:Zap,
    name:"Goldex Pay", nameAr:"جولدكس باي",
    tagline:"FX-Optimized Payments", taglineAr:"مدفوعات محسّنة للعملات",
    desc:"Specialized payment infrastructure for Forex brokers. Multi-currency routing, FX-spread optimization, trader-first UX.",
    descAr:"بنية تحتية متخصصة للوسطاء في الفوركس. توجيه متعدد العملات وتحسين الهامش وتجربة مستخدم للمتداولين.",
    target:"Forex Brokers · MT4/MT5", targetAr:"وسطاء الفوركس · MT4/MT5",
    stack:["Supabase","Vercel","n8n"],
    grad:"from-yellow-400/15 to-yellow-500/5", border:"border-yellow-400/25",
    accent:"text-yellow-300", accentBg:"bg-yellow-400/20",
    status:"Beta", statusColor:"text-yellow-400 bg-yellow-500/10 border-yellow-500/20"
  },
  {
    id:"p2p", icon:Globe,
    name:"Press2Pay", nameAr:"بريس تو باي",
    tagline:"Instant Wallet Payment Links", taglineAr:"روابط دفع فورية للمحافظ",
    desc:"One-click payment links for mobile wallets. Generate, send, track, and reconcile wallet-based payments in seconds.",
    descAr:"روابط دفع بنقرة واحدة للمحافظ المحمولة. توليد وإرسال وتتبع وتسوية مدفوعات المحافظ في ثوانٍ.",
    target:"SMBs · Freelancers · Local Commerce", targetAr:"الشركات الصغيرة · المستقلون · التجارة المحلية",
    stack:["Next.js","Supabase","Vercel","Webhook"],
    grad:"from-purple-500/15 to-purple-600/5", border:"border-purple-500/25",
    accent:"text-purple-400", accentBg:"bg-purple-500/20",
    status:"Building", statusColor:"text-purple-400 bg-purple-500/10 border-purple-500/20"
  }
];

export default function ProductsPage() {
  const { t, lang } = useLang();
  return (
    <div className="page-bg pt-24">
      <section className="section">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-yellow-500/30 bg-yellow-500/10 mb-6">
            <span className="glow-dot"/>
            <span className="text-yellow-400 text-xs font-bold tracking-widest uppercase">The Ecosystem</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-black mb-4 text-grad-gold">{t("products.title")}</h1>
          <p className="text-gray-400 max-w-xl mx-auto text-lg">{t("products.sub")}</p>
        </div>

        {/* ── BRAND CARDS SEED ── */}
        <div className="grid lg:grid-cols-3 gap-6">
          {products.map(p => {
            const Icon = p.icon;
            return (
              <div key={p.id} className={`glass p-7 bg-gradient-to-br ${p.grad} border ${p.border} flex flex-col gap-5 hover:scale-[1.02] transition-all duration-300 group`}>
                <div className="flex items-start justify-between">
                  <div className={`p-3 rounded-xl ${p.accentBg} border border-white/10`}>
                    <Icon size={26} className={p.accent}/>
                  </div>
                  <span className={`text-xs font-bold px-3 py-1 rounded-full border ${p.statusColor}`}>{p.status}</span>
                </div>
                <div>
                  <h2 className={`text-2xl font-black ${p.accent} mb-1`}>{lang==="ar" ? p.nameAr : p.name}</h2>
                  <p className="text-white font-semibold text-sm">{lang==="ar" ? p.taglineAr : p.tagline}</p>
                </div>
                <p className="text-gray-400 text-sm leading-relaxed flex-1">{lang==="ar" ? p.descAr : p.desc}</p>
                <div className="flex items-center gap-2 p-3 rounded-xl bg-white/5 border border-white/5">
                  <Target size={12} className={p.accent}/>
                  <span className="text-xs text-gray-400">{lang==="ar" ? p.targetAr : p.target}</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {p.stack.map(s=>(
                    <span key={s} className="text-xs px-2 py-0.5 rounded-full bg-white/5 border border-white/5 text-gray-500">{s}</span>
                  ))}
                </div>
                <div className={`flex items-center gap-1 text-sm font-semibold ${p.accent} group-hover:gap-2 transition-all`}>
                  <span>Learn More</span><ChevronRight size={14}/>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-14 glass p-8 bg-gradient-to-r from-yellow-500/5 via-purple-500/5 to-yellow-500/5 text-center border border-white/5">
          <p className="text-gray-300 text-lg font-medium mb-2">Each product runs on the same core infrastructure</p>
          <p className="text-gray-500 text-sm">Shared wallet engine · Unified verification layer · Common analytics dashboard</p>
          <div className="flex justify-center flex-wrap gap-3 mt-6">
            <span className="flex items-center gap-1.5 text-xs text-gray-400 bg-white/5 px-3 py-1.5 rounded-full border border-white/10">
              <Globe size={10} className="text-yellow-400"/> Egypt / MENA
            </span>
            <span className="flex items-center gap-1.5 text-xs text-gray-400 bg-white/5 px-3 py-1.5 rounded-full border border-white/10">
              <ExternalLink size={10} className="text-purple-400"/> Vercel Hosted
            </span>
            <span className="flex items-center gap-1.5 text-xs text-gray-400 bg-white/5 px-3 py-1.5 rounded-full border border-white/10">
              <Zap size={10} className="text-green-400"/> Real-Time
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
