"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Moon, Sun, Globe, Menu, X, Zap } from "lucide-react";
import { useTheme } from "@/context/ThemeContext";
import { useLang } from "@/context/LangContext";
import clsx from "clsx";

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const { lang, toggleLang, t } = useLang();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const links = [
    { href:"/",         label: t("nav.home") },
    { href:"/about",    label: t("nav.about") },
    { href:"/systems",  label: t("nav.systems") },
    { href:"/demo",     label: t("nav.demo") },
    { href:"/products", label: t("nav.products") },
    { href:"/cases",    label: t("nav.cases") },
    { href:"/contact",  label: t("nav.contact") }
  ];

  return (
    <>
      <nav className={clsx(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        scrolled ? "bg-dark-900/90 dark:bg-dark-900/90 backdrop-blur-xl border-b border-white/5 shadow-2xl" : "bg-transparent"
      )}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{background:"linear-gradient(135deg,#f59e0b,#d97706)"}}>
              <Zap size={16} className="text-black" />
            </div>
            <span className="font-black text-sm tracking-wide">
              <span className="text-grad-gold">MINA</span>
              <span className="text-gray-400 ml-1 font-medium">ZAKARIA</span>
            </span>
          </Link>

          <div className="hidden lg:flex items-center gap-1">
            {links.map(l => (
              <Link key={l.href} href={l.href}
                className={clsx("px-3 py-2 rounded-lg text-sm font-medium transition-all",
                  pathname===l.href ? "text-yellow-400 bg-yellow-500/10" : "text-gray-400 hover:text-white hover:bg-white/5"
                )}>
                {l.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button onClick={toggleLang}
              className="flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-bold text-gray-400 hover:text-yellow-400 hover:bg-white/5 transition-all">
              <Globe size={14} />
              {lang==="en" ? "ع" : "EN"}
            </button>
            <button onClick={toggleTheme}
              className="p-2 rounded-lg text-gray-400 hover:text-yellow-400 hover:bg-white/5 transition-all">
              {theme==="dark" ? <Sun size={16}/> : <Moon size={16}/>}
            </button>
            <Link href="/contact" className="hidden md:block btn-gold text-xs px-4 py-2">{t("nav.work")}</Link>
            <button onClick={()=>setOpen(!open)} className="lg:hidden p-2 text-gray-400 hover:text-white">
              {open ? <X size={20}/> : <Menu size={20}/>}
            </button>
          </div>
        </div>
      </nav>

      {open && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div className="absolute inset-0 bg-dark-900/95 backdrop-blur-xl" onClick={()=>setOpen(false)}/>
          <div className="relative z-10 flex flex-col items-center justify-center h-full gap-5">
            {links.map(l => (
              <Link key={l.href} href={l.href} onClick={()=>setOpen(false)}
                className={clsx("text-xl font-bold transition-all",
                  pathname===l.href ? "text-grad-gold" : "text-gray-300 hover:text-white")}>
                {l.label}
              </Link>
            ))}
            <Link href="/contact" onClick={()=>setOpen(false)} className="btn-gold mt-4">{t("nav.work")}</Link>
          </div>
        </div>
      )}
    </>
  );
}
