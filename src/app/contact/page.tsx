"use client";
import { useState } from "react";
import { useLang } from "@/context/LangContext";
import { MessageSquare, Mail, Send, CheckCheck, Building2, Link2, Bot, Lightbulb, Phone } from "lucide-react";
import clsx from "clsx";

const types = [
  { v:"psp",         icon:Building2, k:"contact.type.psp" },
  { v:"integration", icon:Link2,     k:"contact.type.integration" },
  { v:"automation",  icon:Bot,       k:"contact.type.automation" },
  { v:"consulting",  icon:Lightbulb, k:"contact.type.consulting" }
];

export default function ContactPage() {
  const { t } = useLang();
  const [form, setForm] = useState({ name:"", email:"", type:"", message:"" });
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    setSending(true);
    await new Promise(r => setTimeout(r, 1500));
    setSending(false);
    setSent(true);
  };

  return (
    <div className="page-bg pt-24">
      <section className="section">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-yellow-500/30 bg-yellow-500/10 mb-6">
            <span className="glow-dot"/>
            <span className="text-yellow-400 text-xs font-bold tracking-widest uppercase">Let&apos;s Build Together</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-black mb-4 text-grad-gold">{t("contact.title")}</h1>
          <p className="text-gray-400 max-w-xl mx-auto text-lg">{t("contact.sub")}</p>
        </div>

        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8">
          {/* ── CONTACT FORM SEED ── */}
          <div className="glass p-8 border border-white/5">
            {sent ? (
              <div className="flex flex-col items-center justify-center min-h-[400px] text-center gap-4">
                <div className="w-16 h-16 rounded-full bg-green-500/20 border border-green-500/30 flex items-center justify-center">
                  <CheckCheck size={28} className="text-green-400"/>
                </div>
                <h3 className="text-2xl font-black text-white">Message Sent</h3>
                <p className="text-gray-400">I&apos;ll get back to you within 24 hours.</p>
                <button onClick={()=>{setSent(false);setForm({name:"",email:"",type:"",message:""});}}
                  className="btn-outline text-sm mt-2">Send Another</button>
              </div>
            ) : (
              <form onSubmit={submit} className="space-y-5">
                <div>
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 block">{t("contact.name")}</label>
                  <input type="text" value={form.name} onChange={e=>setForm(f=>({...f,name:e.target.value}))}
                    placeholder="Your full name" required
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-600 focus:outline-none focus:border-yellow-500/50 transition-all text-sm"/>
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 block">{t("contact.email")}</label>
                  <input type="email" value={form.email} onChange={e=>setForm(f=>({...f,email:e.target.value}))}
                    placeholder="you@company.com" required
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-600 focus:outline-none focus:border-yellow-500/50 transition-all text-sm"/>
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3 block">{t("contact.type")}</label>
                  <div className="grid grid-cols-2 gap-2">
                    {types.map(({v,icon:Icon,k})=>(
                      <button key={v} type="button" onClick={()=>setForm(f=>({...f,type:v}))}
                        className={clsx("flex items-center gap-2 p-3 rounded-xl border text-sm font-medium transition-all",
                          form.type===v ? "border-yellow-500/50 bg-yellow-500/10 text-yellow-400"
                                        : "border-white/10 bg-white/5 text-gray-400 hover:border-white/20")}>
                        <Icon size={14}/>{t(k)}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 block">{t("contact.message")}</label>
                  <textarea value={form.message} onChange={e=>setForm(f=>({...f,message:e.target.value}))}
                    rows={4} placeholder="Describe your project, volume expectations, and timeline..." required
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-600 focus:outline-none focus:border-yellow-500/50 transition-all text-sm resize-none"/>
                </div>
                <button type="submit" disabled={sending}
                  className={clsx("btn-gold w-full flex items-center justify-center gap-2 py-4 text-base", sending && "opacity-70 cursor-not-allowed")}>
                  {sending ? (<><div className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin"/>Sending...</>)
                           : (<><Send size={16}/>{t("contact.send")}</>)}
                </button>
              </form>
            )}
          </div>

          {/* Right column */}
          <div className="flex flex-col gap-5">
            <a href="https://wa.me/201000000000" target="_blank" rel="noopener noreferrer"
              className="glass p-6 border border-green-500/20 bg-gradient-to-br from-green-500/10 to-green-600/5 flex items-center gap-4 hover:scale-[1.02] transition-all duration-300 group">
              <div className="w-12 h-12 rounded-2xl bg-green-500/20 border border-green-500/30 flex items-center justify-center">
                <Phone size={22} className="text-green-400"/>
              </div>
              <div>
                <h3 className="font-bold text-white group-hover:text-green-400 transition-colors">{t("contact.whatsapp")}</h3>
                <p className="text-sm text-gray-500">Fastest response · Usually &lt;1hr</p>
              </div>
            </a>

            <a href="mailto:mina@payontarget.com"
              className="glass p-6 border border-yellow-500/20 bg-gradient-to-br from-yellow-500/10 to-yellow-600/5 flex items-center gap-4 hover:scale-[1.02] transition-all duration-300 group">
              <div className="w-12 h-12 rounded-2xl bg-yellow-500/20 border border-yellow-500/30 flex items-center justify-center">
                <Mail size={22} className="text-yellow-400"/>
              </div>
              <div>
                <h3 className="font-bold text-white group-hover:text-yellow-400 transition-colors">Email</h3>
                <p className="text-sm text-gray-500">mina@payontarget.com</p>
              </div>
            </a>

            <a href="https://t.me/minazakaria" target="_blank" rel="noopener noreferrer"
              className="glass p-6 border border-blue-500/20 bg-gradient-to-br from-blue-500/10 to-blue-600/5 flex items-center gap-4 hover:scale-[1.02] transition-all duration-300 group">
              <div className="w-12 h-12 rounded-2xl bg-blue-500/20 border border-blue-500/30 flex items-center justify-center">
                <MessageSquare size={22} className="text-blue-400"/>
              </div>
              <div>
                <h3 className="font-bold text-white group-hover:text-blue-400 transition-colors">{t("contact.telegram")}</h3>
                <p className="text-sm text-gray-500">@minazakaria · DMs open</p>
              </div>
            </a>

            <div className="glass p-6 border border-white/5">
              <h4 className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-4">What Happens Next</h4>
              <div className="space-y-3">
                {["I read your message within 24h","Discovery call to understand your needs","Proposal with architecture + timeline","We build it"].map((step,i)=>(
                  <div key={i} className="flex items-start gap-3">
                    <span className="w-5 h-5 rounded-full bg-yellow-500/20 border border-yellow-500/30 flex items-center justify-center text-xs font-bold text-yellow-400 shrink-0 mt-0.5">
                      {i+1}
                    </span>
                    <span className="text-sm text-gray-400">{step}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
