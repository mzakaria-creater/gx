"use client";
import { useState } from "react";
import { useLang } from "@/context/LangContext";
import { Store, Wallet, CreditCard, Upload, ShieldCheck, CheckCircle2, ArrowRight, Play, RotateCcw, Clock, CheckCheck, AlertCircle } from "lucide-react";
import clsx from "clsx";

type Status = "idle"|"active"|"done"|"error";

const steps = [
  { id:1, key:"demo.step1", icon:Store,        dur:600, en:"POST /api/checkout → merchant_id + amount validated",          ar:"إرسال طلب API مع معرف التاجر والمبلغ" },
  { id:2, key:"demo.step2", icon:Wallet,       dur:500, en:"Engine selects wallet_042 (38,500 EGP of 60k limit left)",     ar:"اختيار المحفظة 042 — متاح: 38,500 جنيه" },
  { id:3, key:"demo.step3", icon:CreditCard,   dur:900, en:"Customer receives link → transfers 5,000 EGP to wallet_042",  ar:"العميل يستلم رابط الدفع ويحوّل 5,000 جنيه" },
  { id:4, key:"demo.step4", icon:Upload,       dur:700, en:"Screenshot uploaded → OCR: amount=5000, ref=TXN-8821",        ar:"رفع لقطة الشاشة → OCR يستخرج المبلغ والمرجع" },
  { id:5, key:"demo.step5", icon:ShieldCheck,  dur:500, en:"Amount ✓  Ref ✓  Timestamp within window ✓",                 ar:"المبلغ ✓  المرجع ✓  التوقيت ضمن النافذة ✓" },
  { id:6, key:"demo.step6", icon:CheckCircle2, dur:400, en:"TXN-8821 → APPROVED · Webhook fired · Balance updated",       ar:"TXN-8821 → مُوافَق عليه · إرسال Webhook · تحديث الرصيد" }
];

export default function DemoPage() {
  const { t, lang } = useLang();
  const [statuses, setStatuses] = useState<Status[]>(Array(steps.length).fill("idle"));
  const [running, setRunning] = useState(false);

  const run = async () => {
    if (running) return;
    setRunning(true);
    setStatuses(Array(steps.length).fill("idle"));
    for (let i=0; i<steps.length; i++) {
      setStatuses(p => p.map((s,idx) => idx===i ? "active" : s));
      await new Promise(r => setTimeout(r, steps[i].dur));
      setStatuses(p => p.map((s,idx) => idx===i ? "done" : s));
      await new Promise(r => setTimeout(r, 120));
    }
    setRunning(false);
  };

  const reset = () => { if (!running) setStatuses(Array(steps.length).fill("idle")); };
  const allDone = statuses.every(s => s==="done");

  return (
    <div className="page-bg pt-24">
      <section className="section">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-yellow-500/30 bg-yellow-500/10 mb-6">
            <span className="glow-dot animate-pulse"/>
            <span className="text-yellow-400 text-xs font-bold tracking-widest uppercase">Interactive Demo</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-black mb-4 text-grad-gold">{t("demo.title")}</h1>
          <p className="text-gray-400 max-w-xl mx-auto">{t("demo.sub")}</p>
        </div>

        {/* ── FLOW SEED ── */}
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2 text-xs">
              <span className="text-gray-600">Transaction:</span>
              <span className="font-mono text-yellow-400 font-bold">TXN-8821</span>
              <span className="text-gray-600">·</span>
              <span className="font-mono text-gray-400">5,000 EGP</span>
            </div>
            {allDone && (
              <div className="flex items-center gap-1.5 text-green-400 text-xs font-bold">
                <CheckCheck size={14}/> APPROVED
              </div>
            )}
          </div>

          <div className="space-y-3 mb-8">
            {steps.map((step, i) => {
              const Icon = step.icon;
              const status = statuses[i];
              const detail = lang==="ar" ? step.ar : step.en;
              return (
                <div key={step.id} className={clsx(
                  "glass p-4 md:p-5 transition-all duration-500 border",
                  status==="idle"   && "border-white/5 opacity-50",
                  status==="active" && "border-yellow-500/60 bg-yellow-500/5 scale-[1.01] shadow-lg shadow-yellow-500/10",
                  status==="done"   && "border-green-500/30 bg-green-500/5",
                  status==="error"  && "border-red-500/40 bg-red-500/5"
                )}>
                  <div className="flex items-center gap-4">
                    <div className={clsx(
                      "w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border transition-all duration-300",
                      status==="idle"   && "bg-white/5 border-white/10",
                      status==="active" && "bg-yellow-500/20 border-yellow-500/40",
                      status==="done"   && "bg-green-500/20 border-green-500/40",
                      status==="error"  && "bg-red-500/20 border-red-500/40"
                    )}>
                      {status==="active" ? <Clock size={18} className="text-yellow-400 animate-spin" style={{animationDuration:"1s"}}/>
                       : status==="done"   ? <CheckCircle2 size={18} className="text-green-400"/>
                       : status==="error"  ? <AlertCircle size={18} className="text-red-400"/>
                       : <Icon size={18} className="text-gray-500"/>}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-0.5">
                        <span className="text-xs font-bold uppercase tracking-wider text-gray-500">Step {step.id}</span>
                        {status==="active" && <span className="text-xs text-yellow-400 font-semibold">Processing...</span>}
                        {status==="done"   && <span className="text-xs text-green-400 font-semibold">Complete</span>}
                      </div>
                      <p className={clsx("font-semibold text-sm mb-1", status==="done" ? "text-white" : "text-gray-300")}>
                        {t(step.key)}
                      </p>
                      {status!=="idle" && <p className="text-xs text-gray-500 font-mono truncate">{detail}</p>}
                    </div>
                    {i < steps.length-1 && (
                      <ArrowRight size={14} className={clsx("shrink-0 transition-colors", status==="done" ? "text-green-400" : "text-gray-700")}/>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex gap-4 justify-center">
            <button onClick={run} disabled={running}
              className={clsx("btn-gold flex items-center gap-2 px-8 py-4 text-base", running && "opacity-50 cursor-not-allowed")}>
              <Play size={18}/>{t("demo.run")}
            </button>
            <button onClick={reset} disabled={running} className="btn-outline flex items-center gap-2 px-6 py-4">
              <RotateCcw size={16}/>{t("demo.reset")}
            </button>
          </div>

          {allDone && (
            <div className="mt-8 glass p-6 bg-gradient-to-br from-green-500/10 to-green-600/5 border border-green-500/20 text-center">
              <CheckCheck size={32} className="text-green-400 mx-auto mb-3"/>
              <h3 className="font-black text-green-400 text-xl mb-1">Transaction Approved</h3>
              <p className="text-gray-400 text-sm">TXN-8821 · 5,000 EGP · Processed in ~3.5s</p>
              <p className="text-xs text-gray-600 mt-2">Webhook fired → Merchant notified → Wallet balance updated</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
