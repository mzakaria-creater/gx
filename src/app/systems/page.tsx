"use client";
import { useLang } from "@/context/LangContext";
import { Server, Wallet, ShieldCheck, Zap, BarChart3, CheckCircle2, ArrowRight } from "lucide-react";
import Link from "next/link";

const systems = [
  {
    icon: Wallet, title:"Wallet Allocation Engine", tag:"LIVE",
    desc:"Multi-wallet pool with intelligent load balancing. Respects daily and monthly limits per wallet. Auto-rotates when limits are hit.",
    features:["Multi-wallet pool management","60k/day · 200k/month per wallet","Auto load-balancing & failover","Real-time limit tracking"],
    stack:["Supabase DB","Edge Functions","n8n"],
    grad:"from-purple-500/20 to-purple-600/5", border:"border-purple-500/20", accent:"text-purple-400", accentBg:"bg-purple-500/20"
  },
  {
    icon: ShieldCheck, title:"Verification System", tag:"LIVE",
    desc:"Screenshot-based payment proof. OCR extraction validates amounts. SMS automation via MacroDroid. Manual override with audit trail.",
    features:["Screenshot upload + OCR","SMS automation (MacroDroid)","Amount mismatch detection","Manual + auto approval"],
    stack:["OCR API","MacroDroid","Supabase"],
    grad:"from-blue-500/20 to-blue-600/5", border:"border-blue-500/20", accent:"text-blue-400", accentBg:"bg-blue-500/20"
  },
  {
    icon: Zap, title:"Automation Layer", tag:"LIVE",
    desc:"n8n workflows connecting every system. Slack approval flows for edge cases. Sub-90s response time for escalations.",
    features:["n8n workflow engine","Slack approval integration","OCR data extraction","Auto escalation rules"],
    stack:["n8n","Slack API","Webhooks"],
    grad:"from-orange-500/20 to-orange-600/5", border:"border-orange-500/20", accent:"text-orange-400", accentBg:"bg-orange-500/20"
  },
  {
    icon: BarChart3, title:"Dashboard & Analytics", tag:"LIVE",
    desc:"Real-time transaction tracking with CFO-level metrics. Full reconciliation view. Merchant-facing and operator-facing dashboards.",
    features:["Real-time transaction feed","CFO metrics (volume, fees, FX)","Reconciliation module","Multi-role dashboards"],
    stack:["Next.js","Supabase Realtime","Recharts"],
    grad:"from-green-500/20 to-green-600/5", border:"border-green-500/20", accent:"text-green-400", accentBg:"bg-green-500/20"
  }
];

export default function SystemsPage() {
  const { t } = useLang();
  return (
    <div className="page-bg pt-24">
      <section className="section">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-yellow-500/30 bg-yellow-500/10 mb-6">
            <span className="glow-dot animate-pulse"/> <span className="text-yellow-400 text-xs font-bold tracking-widest uppercase">Production Infrastructure</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-black mb-4 text-grad-gold">{t("systems.title")}</h1>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">{t("systems.sub")}</p>
        </div>

        {/* ── GATEWAY SEED (featured) ── */}
        <div className="glass p-8 md:p-10 bg-gradient-to-br from-yellow-500/20 to-yellow-600/5 border border-yellow-500/20 mb-6 hover:scale-[1.005] transition-all duration-300">
          <div className="flex flex-col md:flex-row gap-8">
            <div className="md:w-1/2">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 rounded-xl bg-yellow-500/20 border border-yellow-500/30"><Server size={28} className="text-yellow-400"/></div>
                <span className="text-xs font-bold tracking-widest text-yellow-400 uppercase bg-yellow-500/20 px-2 py-0.5 rounded-full">LIVE</span>
              </div>
              <h2 className="text-2xl font-black text-white mb-3">{t("systems.gateway.title")}</h2>
              <p className="text-gray-400 leading-relaxed mb-6">{t("systems.gateway.desc")}</p>
              <div className="flex flex-wrap gap-2 mb-6">
                {["REST API","Supabase","Edge Functions"].map(s=>(
                  <span key={s} className="text-xs px-3 py-1 rounded-full bg-white/5 border border-white/10 text-gray-300">{s}</span>
                ))}
              </div>
              <Link href="/demo" className="btn-gold inline-flex items-center gap-2 text-sm">See Live Demo <ArrowRight size={14}/></Link>
            </div>
            <div className="md:w-1/2 space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-4">Core Capabilities</h4>
              {["systems.gateway.f1","systems.gateway.f2","systems.gateway.f3","systems.gateway.f4"].map(k=>(
                <div key={k} className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/5">
                  <CheckCircle2 size={16} className="text-yellow-400 shrink-0"/>
                  <span className="text-sm text-gray-300">{t(k)}</span>
                </div>
              ))}
              <div className="mt-4 p-4 rounded-xl bg-dark-900 border border-white/5 font-mono text-xs">
                <div className="text-gray-500 mb-2">{"// POST /api/checkout"}</div>
                <div className="text-green-400">{"{"}</div>
                <div className="pl-4 text-yellow-300">&quot;merchant_id&quot;<span className="text-gray-400">: </span><span className="text-blue-300">&quot;mzk_live_xxxx&quot;</span><span className="text-gray-400">,</span></div>
                <div className="pl-4 text-yellow-300">&quot;amount&quot;<span className="text-gray-400">: </span><span className="text-purple-300">5000</span><span className="text-gray-400">,</span></div>
                <div className="pl-4 text-yellow-300">&quot;currency&quot;<span className="text-gray-400">: </span><span className="text-blue-300">&quot;EGP&quot;</span></div>
                <div className="text-green-400">{"}"}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Remaining systems */}
        <div className="grid md:grid-cols-2 gap-5">
          {systems.map(sys=>{
            const Icon=sys.icon;
            return (
              <div key={sys.title} className={`glass p-6 bg-gradient-to-br ${sys.grad} border ${sys.border} hover:scale-[1.01] transition-all duration-300`}>
                <div className="flex items-start gap-4 mb-4">
                  <div className={`p-2.5 rounded-xl ${sys.accentBg} border border-white/10`}><Icon size={22} className={sys.accent}/></div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-bold text-white">{sys.title}</h3>
                      <span className={`text-xs font-bold ${sys.accent} bg-white/5 px-2 py-0.5 rounded-full`}>{sys.tag}</span>
                    </div>
                    <p className="text-sm text-gray-400 leading-relaxed">{sys.desc}</p>
                  </div>
                </div>
                <div className="space-y-1.5 mb-4">
                  {sys.features.map(f=>(
                    <div key={f} className="flex items-center gap-2">
                      <div className={`w-1.5 h-1.5 rounded-full ${sys.accentBg}`}/>
                      <span className="text-xs text-gray-400">{f}</span>
                    </div>
                  ))}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {sys.stack.map(s=><span key={s} className="text-xs px-2 py-0.5 rounded-full bg-white/5 border border-white/5 text-gray-500">{s}</span>)}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
