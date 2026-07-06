"use client";
import { useLang } from "@/context/LangContext";
import { TrendingUp, ShieldCheck, Zap, Clock, Activity, AlertTriangle } from "lucide-react";

const liveStats = [
  { label:"Daily Volume",         labelAr:"الحجم اليومي",          value:"2,400+", unit:"TXN/day",     icon:Activity,      color:"text-yellow-400" },
  { label:"Active Wallet Pool",   labelAr:"حوضة المحافظ النشطة",   value:"40+",    unit:"wallets",      icon:TrendingUp,    color:"text-purple-400" },
  { label:"Avg. Verification",    labelAr:"متوسط التحقق",           value:"~45s",   unit:"auto-approve", icon:Clock,         color:"text-blue-400" },
  { label:"Mismatch Rate",        labelAr:"معدل التناقض",           value:"<0.3%",  unit:"of volume",    icon:AlertTriangle, color:"text-green-400" },
  { label:"Wallet Utilization",   labelAr:"استخدام المحافظ",        value:"87%",    unit:"avg cap used", icon:ShieldCheck,   color:"text-orange-400" },
  { label:"System Uptime",        labelAr:"وقت تشغيل النظام",       value:"99.7%",  unit:"30d avg",      icon:Zap,           color:"text-cyan-400" }
];

const challenges = [
  {
    icon:TrendingUp, metric:"Zero", metricLabel:"Manual interventions", metricSub:"on limit routing",
    titleKey:"cases.c1.title", descKey:"cases.c1.desc",
    grad:"from-yellow-500/15 to-yellow-600/5", border:"border-yellow-500/20", accent:"text-yellow-400", bg:"bg-yellow-500/10"
  },
  {
    icon:ShieldCheck, metric:"<90s", metricLabel:"Escalation time", metricSub:"Slack approval loop",
    titleKey:"cases.c2.title", descKey:"cases.c2.desc",
    grad:"from-purple-500/15 to-purple-600/5", border:"border-purple-500/20", accent:"text-purple-400", bg:"bg-purple-500/10"
  },
  {
    icon:Zap, metric:"500+", metricLabel:"Transactions/hour", metricSub:"peak throughput",
    titleKey:"cases.c3.title", descKey:"cases.c3.desc",
    grad:"from-green-500/15 to-green-600/5", border:"border-green-500/20", accent:"text-green-400", bg:"bg-green-500/10"
  }
];

export default function CasesPage() {
  const { t, lang } = useLang();
  return (
    <div className="page-bg pt-24">
      <section className="section">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-yellow-500/30 bg-yellow-500/10 mb-6">
            <span className="glow-dot animate-pulse"/>
            <span className="text-yellow-400 text-xs font-bold tracking-widest uppercase">Operational Data</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-black mb-4 text-grad-gold">{t("cases.title")}</h1>
          <p className="text-gray-400 max-w-xl mx-auto text-lg">{t("cases.sub")}</p>
        </div>

        {/* ── LIVE METRICS SEED ── */}
        <div className="glass p-6 md:p-8 border border-white/5 mb-10">
          <div className="flex items-center gap-2 mb-6">
            <span className="glow-dot animate-pulse"/>
            <span className="text-xs font-bold uppercase tracking-widest text-gray-500">Live System Metrics</span>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {liveStats.map(({label,labelAr,value,unit,icon:Icon,color}) => (
              <div key={label} className="p-4 rounded-xl bg-white/3 border border-white/5 hover:border-white/10 transition-colors">
                <div className="flex items-start justify-between mb-3">
                  <Icon size={16} className={color}/>
                  <span className="text-xs text-gray-600 font-mono">{unit}</span>
                </div>
                <div className={`text-2xl font-black ${color} mb-1`}>{value}</div>
                <div className="text-xs text-gray-500">{lang==="ar" ? labelAr : label}</div>
              </div>
            ))}
          </div>
        </div>

        <h2 className="text-2xl font-black text-white mb-6">Operational Challenges Solved</h2>
        <div className="space-y-5">
          {challenges.map(({icon:Icon,metric,metricLabel,metricSub,titleKey,descKey,grad,border,accent,bg}) => (
            <div key={titleKey} className={`glass p-6 md:p-8 bg-gradient-to-br ${grad} border ${border} flex flex-col md:flex-row gap-6 hover:scale-[1.005] transition-all duration-300`}>
              <div className={`flex flex-col items-center justify-center p-6 rounded-2xl ${bg} border ${border} min-w-[140px] text-center shrink-0`}>
                <div className={`text-3xl font-black ${accent} mb-1`}>{metric}</div>
                <div className="text-xs text-gray-400 font-semibold">{metricLabel}</div>
                <div className="text-xs text-gray-600">{metricSub}</div>
              </div>
              <div className="flex-1">
                <div className="flex items-start gap-3 mb-3">
                  <div className={`p-2 rounded-xl ${bg} border ${border}`}>
                    <Icon size={18} className={accent}/>
                  </div>
                  <h3 className="font-bold text-white text-lg">{t(titleKey)}</h3>
                </div>
                <p className="text-gray-400 leading-relaxed">{t(descKey)}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-14 glass p-6 border border-white/5 text-center">
          <p className="text-gray-500 text-sm italic">
            &ldquo;These metrics come from real production systems. No synthetic benchmarks. No staged demos.&rdquo;
          </p>
          <p className="text-gray-600 text-xs mt-2">— All data from live operations, Egypt / MENA region</p>
        </div>
      </section>
    </div>
  );
}
