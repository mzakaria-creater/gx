"use client";
import { useLang } from "@/context/LangContext";
import { Target } from "lucide-react";

const steps = [
  { yr:"about.step1.year", ti:"about.step1.title", de:"about.step1.desc", c:"bg-yellow-500 border-yellow-500" },
  { yr:"about.step2.year", ti:"about.step2.title", de:"about.step2.desc", c:"bg-purple-500 border-purple-500" },
  { yr:"about.step3.year", ti:"about.step3.title", de:"about.step3.desc", c:"bg-yellow-500 border-yellow-500" },
  { yr:"about.step4.year", ti:"about.step4.title", de:"about.step4.desc", c:"bg-purple-500 border-purple-500" }
];

export default function AboutPage() {
  const { t } = useLang();
  return (
    <div className="page-bg pt-24">
      <section className="section">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-yellow-500/30 bg-yellow-500/10 mb-6">
            <span className="glow-dot"/> <span className="text-yellow-400 text-xs font-bold tracking-widest uppercase">The Story</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-black mb-4 text-grad-gold">{t("about.title")}</h1>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">{t("about.sub")}</p>
        </div>

        {/* ── TIMELINE SEED ── */}
        <div className="relative max-w-3xl mx-auto">
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-yellow-500 via-purple-500 to-transparent opacity-25 -translate-x-1/2"/>
          <div className="space-y-12">
            {steps.map(({yr,ti,de,c},i)=>(
              <div key={yr} className={`relative flex flex-col ${i%2===0?"md:flex-row":"md:flex-row-reverse"} gap-8 items-start md:items-center`}>
                <div className={`absolute left-8 md:left-1/2 w-4 h-4 rounded-full border-2 ${c} -translate-x-1/2 z-10 shadow-lg`}/>
                <div className={`md:w-1/2 ${i%2===0?"md:text-right md:pr-12":"md:pl-12"} pl-20 md:pl-0`}>
                  <span className="text-xs font-black tracking-widest text-yellow-400 uppercase">{t(yr)}</span>
                </div>
                <div className={`glass p-6 md:w-1/2 ${i%2===0?"md:pl-12":"md:pr-12"} ml-20 md:ml-0 hover:scale-[1.02] transition-transform duration-300`}>
                  <h3 className="font-bold text-white text-lg mb-2">{t(ti)}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{t(de)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Mission box */}
        <div className="mt-20 max-w-3xl mx-auto">
          <div className="glass p-8 bg-gradient-to-br from-yellow-500/10 to-purple-500/10 border border-yellow-500/20">
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-xl bg-yellow-500/20 border border-yellow-500/30">
                <Target size={24} className="text-yellow-400"/>
              </div>
              <div>
                <h3 className="font-bold text-yellow-400 text-lg mb-3">{t("about.mission")}</h3>
                <p className="text-gray-300 leading-relaxed">{t("about.mission.desc")}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
