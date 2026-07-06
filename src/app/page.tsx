"use client";
import Link from "next/link";
import { ArrowRight, TrendingUp, Wallet, Activity, Users, Server, Shield, Zap, ChevronRight } from "lucide-react";
import { useLang } from "@/context/LangContext";

const metrics = [
  { key:"home.metrics.txn",     value:"2,400+", icon:TrendingUp, color:"text-yellow-400" },
  { key:"home.metrics.wallets", value:"40+",    icon:Wallet,     color:"text-purple-400" },
  { key:"home.metrics.uptime",  value:"99.7%",  icon:Activity,   color:"text-green-400" },
  { key:"home.metrics.clients", value:"15+",    icon:Users,      color:"text-blue-400" }
];

const cards = [
  { icon:Server,  title:"Payment Gateway Architecture", desc:"API-first PSP systems — checkout, routing, callbacks", grad:"from-yellow-500/20 to-yellow-600/5" },
  { icon:Wallet,  title:"Mobile Wallet Orchestration",  desc:"Multi-wallet pooling with 60k/day · 200k/month limits", grad:"from-purple-500/20 to-purple-600/5" },
  { icon:Zap,     title:"Automation Layer",             desc:"n8n + OCR + Slack approvals in under 90s", grad:"from-blue-500/20 to-blue-600/5" },
  { icon:Shield,  title:"High-Risk Processing",         desc:"Forex & iGaming flows with real fraud detection", grad:"from-green-500/20 to-green-600/5" }
];

export default function HomePage() {
  const { t } = useLang();
  return (
    <div className="page-bg">
      {/* ── HERO SEED ── */}
      <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-6 text-center">
        <div className="orb orb-gold w-96 h-96 -top-20 -left-20" style={{animationDelay:"0s"}}/>
        <div className="orb orb-purple w-80 h-80 top-1/3 -right-20" style={{animationDelay:"2s"}}/>
        <div className="orb orb-gold w-64 h-64 bottom-20 left-1/3" style={{animationDelay:"4s"}}/>
        <div className="absolute inset-0 opacity-[0.025]"
          style={{backgroundImage:"linear-gradient(rgba(245,158,11,0.5) 1px,transparent 1px),linear-gradient(90deg,rgba(245,158,11,0.5) 1px,transparent 1px)",backgroundSize:"60px 60px"}}/>

        <div className="relative z-10 max-w-5xl">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-yellow-500/30 bg-yellow-500/10 mb-8">
            <span className="glow-dot animate-pulse"/>
            <span className="text-yellow-400 text-xs font-bold tracking-widest uppercase">PSP Founder · Egypt / MENA</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-black leading-tight mb-6">
            <span className="text-white dark:text-white block">{t("home.hero.title")}</span>
            <span className="text-grad-gold block">{t("home.hero.title2")}</span>
          </h1>
          <p className="text-gray-400 text-lg md:text-xl mb-10 max-w-2xl mx-auto">{t("home.hero.sub")}</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/systems" className="btn-gold flex items-center justify-center gap-2 text-base px-8 py-4">
              {t("home.hero.cta1")} <ArrowRight size={18}/>
            </Link>
            <Link href="/contact" className="btn-outline flex items-center justify-center gap-2 text-base px-8 py-4">
              {t("home.hero.cta2")} <ChevronRight size={18}/>
            </Link>
          </div>
        </div>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-30">
          <span className="text-xs text-gray-500 tracking-widest uppercase">Scroll</span>
          <div className="w-px h-8 bg-gradient-to-b from-yellow-500 to-transparent"/>
        </div>
      </section>

      {/* ── METRICS STRIP ── */}
      <section className="border-y border-white/5 bg-dark-800/50 py-8">
        <div className="max-w-5xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-6">
          {metrics.map(({key,value,icon:Icon,color})=>(
            <div key={key} className="flex flex-col items-center gap-2 text-center">
              <div className={`${color} bg-white/5 rounded-xl p-3`}><Icon size={22}/></div>
              <span className="text-3xl font-black text-white">{value}</span>
              <span className="text-xs text-gray-500 uppercase tracking-wider">{t(key)}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── WHAT I BUILD ── */}
      <section className="section">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-black mb-3 text-grad-gold">{t("home.what.title")}</h2>
          <p className="text-gray-500">{t("home.what.sub")}</p>
        </div>
        <div className="grid md:grid-cols-2 gap-5">
          {cards.map(({icon:Icon,title,desc,grad})=>(
            <div key={title} className={`glass p-6 bg-gradient-to-br ${grad} hover:scale-[1.01] transition-transform duration-300`}>
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-white/5 border border-white/10 shrink-0">
                  <Icon size={22} className="text-yellow-400"/>
                </div>
                <div>
                  <h3 className="font-bold text-white mb-2">{title}</h3>
                  <p className="text-sm text-gray-400 leading-relaxed">{desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-12">
          <Link href="/systems" className="btn-gold inline-flex items-center gap-2">
            Explore All Systems <ArrowRight size={16}/>
          </Link>
        </div>
      </section>

      {/* ── PROOF QUOTE ── */}
      <section className="section pt-0">
        <div className="glass p-8 md:p-12 bg-gradient-to-br from-yellow-500/5 to-purple-500/5 text-center">
          <blockquote className="text-xl md:text-3xl font-bold text-white leading-relaxed max-w-3xl mx-auto">
            "I built systems that process{" "}
            <span className="text-grad-gold">real money</span> under{" "}
            <span className="text-grad-purple">real constraints</span>."
          </blockquote>
          <p className="text-gray-600 mt-4 text-sm">— Not a slide deck. Production infrastructure.</p>
        </div>
      </section>
    </div>
  );
}
