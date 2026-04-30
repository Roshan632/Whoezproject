"use client";

import React, { useState, useRef, useEffect } from "react";
import { Search, MapPin, Phone, Mail, ChevronDown } from "lucide-react";

const SEARCH_INDEX = [
  { label: "Overview", tab: "Overview", hint: "Dashboard & company stats" },
  { label: "What We Do", tab: "What We Do", hint: "01-04 Core Service Architecture" },
  { label: "Our DNA", tab: "Our DNA", hint: "Core identity, vision & journey" },
  { label: "Industry", tab: "Industry", hint: "Verticals: Healthcare, Real Estate, Fintech & more" },
  { label: "Project", tab: "Project", hint: "Active project showroom" },
];

const BottomBar = ({ setActiveTab }: { setActiveTab?: (tab: string) => void }) => {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [count, setCount] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const results = query.trim().length > 0
    ? SEARCH_INDEX.filter(i => i.label.toLowerCase().includes(query.toLowerCase())).slice(0, 5)
    : [];

  useEffect(() => {
    const interval = setInterval(() => setCount(p => p + 1), 1500);
    return () => clearInterval(interval);
  }, []);

  const handleSelect = (item: (typeof SEARCH_INDEX)[number]) => {
    setActiveTab?.(item.tab);
    setQuery("");
    setOpen(false);
  };

  return (
    <div className="border-t border-black/8 px-6 md:px-10 py-3 flex flex-col md:grid md:grid-cols-3 md:items-center gap-3 md:gap-0 bg-white">
      <div className="flex items-center gap-4 justify-center md:justify-end md:order-3 flex-wrap">
        {["Become A Partner", "Careers", "Blogs & News", "Events"].map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab?.(tab)}
            className="text-[9px] text-third font-black uppercase tracking-widest hover:text-primary transition-colors cursor-pointer"
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="flex flex-row items-center gap-3 md:contents">
        <div className="flex items-center justify-start flex-shrink-0 md:order-1">
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse flex-shrink-0" />
            <span className="text-[10px] font-medium text-third/60 whitespace-nowrap">
              <span className="text-third font-black">{count.toLocaleString()}</span><span className="hidden md:inline"> People have already begun.</span>
            </span>
          </div>
        </div>

        <div ref={containerRef} className="relative flex flex-1 md:justify-center md:order-2">
          <label className="flex items-center gap-2 rounded-full border border-black/10 bg-white px-4 py-1.5 shadow-sm w-full max-w-[280px]">
            <Search className="w-3 h-3 text-third/40 flex-shrink-0" />
            <input
              type="text"
              value={query}
              onChange={(e) => { setQuery(e.target.value); setOpen(true); }}
              className="w-full bg-transparent text-[11px] font-medium text-third/70 outline-none"
              placeholder="Search services..."
            />
          </label>

          {open && results.length > 0 && (
            <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 w-[280px] bg-white border border-black/8 rounded-xl shadow-xl overflow-hidden z-50">
              {results.map((item, i) => (
                <button
                  key={i}
                  onMouseDown={() => handleSelect(item)}
                  className="w-full flex items-start gap-3 px-4 py-2.5 hover:bg-black/[0.03] transition-colors text-left group"
                >
                  <Search className="w-3 h-3 text-third/30 mt-0.5" />
                  <div className="min-w-0">
                    <p className="text-[11px] font-black text-third uppercase tracking-tight leading-none">{item.label}</p>
                    <p className="text-[9px] text-third/40 font-medium mt-0.5 truncate">{item.hint}</p>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const ScratchCanvas = ({ width, height, revealed }: { width: number; height: number; revealed?: boolean }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isDrawingRef = useRef(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;
    ctx.fillStyle = "#A3A3A3";
    ctx.fillRect(0, 0, width, height);
    for (let i = 0; i < 300; i++) {
      ctx.fillStyle = Math.random() > 0.5 ? "rgba(255,255,255,0.2)" : "rgba(0,0,0,0.1)";
      ctx.fillRect(Math.random() * width, Math.random() * height, 1, 1);
    }
  }, [width, height]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const getPos = (e: MouseEvent | TouchEvent) => {
      const rect = canvas.getBoundingClientRect();
      const clientX = "touches" in e ? e.touches[0].clientX : (e as MouseEvent).clientX;
      const clientY = "touches" in e ? e.touches[0].clientY : (e as MouseEvent).clientY;
      return { x: clientX - rect.left, y: clientY - rect.top };
    };
    const draw = (e: MouseEvent | TouchEvent) => {
      if (!isDrawingRef.current) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      const { x, y } = getPos(e);
      ctx.globalCompositeOperation = "destination-out";
      ctx.beginPath();
      ctx.arc(x, y, 7, 0, Math.PI * 2);
      ctx.fill();
    };
    const start = (e: any) => { isDrawingRef.current = true; draw(e); };
    const stop = () => { isDrawingRef.current = false; };
    canvas.addEventListener("mousedown", start);
    canvas.addEventListener("mousemove", draw);
    window.addEventListener("mouseup", stop);
    return () => {
      canvas.removeEventListener("mousedown", start);
      canvas.removeEventListener("mousemove", draw);
      window.removeEventListener("mouseup", stop);
    };
  }, []);

  return <canvas ref={canvasRef} width={width} height={height} className="absolute inset-0 cursor-pointer rounded-sm" style={{ opacity: revealed ? 0 : 1 }} />;
};

const LegalNumbers = () => {
  const items = [
    { label: "pan", value: "613737924" },
    { label: "vat", value: "618471924" },
    { label: "umc", value: "620194837" },
    { label: "wgc", value: "000000001" }
  ];
  return (
    <div className="flex items-center justify-between w-full max-w-[560px] md:max-w-[640px] text-[9px] md:text-[9.5px] font-black uppercase tracking-tight mt-6">
      {items.map((item, idx) => (
        <div key={idx} className="flex items-center gap-1.5 flex-shrink-0">
          <span className="text-third/40">{item.label}:</span>
          <div className="relative px-2 py-0.5 bg-black/5 rounded flex items-center justify-center overflow-hidden min-w-[85px] md:min-w-[105px]">
            <span className="text-primary relative z-0 tracking-tighter text-[9px]">{item.value}</span>
            <ScratchCanvas width={105} height={18} />
          </div>
        </div>
      ))}
    </div>
  );
};

const Footer = ({ isDarkMode, setActiveTab }: { isDarkMode: boolean; setActiveTab?: (tab: string) => void }) => {
  const [contactOpen, setContactOpen] = useState(false);
  const [selectedMethod, setSelectedMethod] = useState("");
  const CONTACT_METHODS = [
    { name: "WhatsApp", link: "https://wa.me/+9779700167212" },
    { name: "Messenger", link: "https://m.me/yourpage" },
    { name: "Email", link: "mailto:nepal@whoezgroup.com" },
    { name: "Viber", link: "viber://chat?number=+9779700167212" },
    { name: "Imo", link: "https://imo.im/" },
    { name: "Telegram", link: "https://t.me/whoezgroup" },
    { name: "Phone", link: "tel:+9779700167212" }
  ];

  return (
    <footer className="w-full border-t border-black/8 bg-white text-third">
      <div className="grid grid-cols-1 md:grid-cols-[1.1fr_1.9fr_1fr] border-b border-black/8">

        {/* Section 1: Identity & Forms */}
        <div className="p-8 md:p-10 border-r border-primary/20 flex flex-col gap-4">
          <div className="flex items-center">
            <img src="/footer_logo.png" alt="Whoez Group Logo" className="h-[3.5rem] md:h-20 w-auto object-contain" />
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-[11px] font-bold text-third/60 uppercase tracking-tight">
              <button onClick={() => setActiveTab?.("Policies")} className="hover:text-primary transition-colors">Terms of Use</button>
              <span className="opacity-20">•</span>
              <button onClick={() => setActiveTab?.("Policies")} className="hover:text-primary transition-colors">Privacy Policy</button>
              <span className="opacity-20">•</span>
              <button onClick={() => setActiveTab?.("Policies")} className="hover:text-primary transition-colors">Cookies Policy</button>
            </div>
            <p className="text-[11px] font-black text-third tracking-[0.05em] uppercase whitespace-nowrap">
              © {new Date().getFullYear()} WHOEZ GROUP — ALL RIGHTS RESERVED
            </p>
          </div>

          <div className="space-y-4 pt-4 max-w-[380px]">
            <div className="space-y-2">
              <span className="text-[11px] font-black text-third uppercase tracking-widest block">STAY UPDATED</span>
              <div className="flex items-center border border-black/10 rounded-sm overflow-hidden bg-white shadow-sm h-11">
                <input
                  type="email"
                  placeholder="Enter your email address..."
                  className="flex-1 px-4 text-[11px] font-medium text-third/70 outline-none"
                />
                <button className="h-full px-6 bg-primary text-white text-[10px] font-black uppercase tracking-widest hover:bg-primary/90 transition-colors">
                  SUBSCRIBE
                </button>
              </div>
            </div>

            <div className="space-y-2">
              <span className="text-[11px] font-black text-third uppercase tracking-widest block">STAY CONNECTED:</span>
              <div className="relative">
                <div className="flex items-center border border-black/10 rounded-sm overflow-hidden bg-white shadow-sm h-11">
                  <div
                    onClick={() => setContactOpen(!contactOpen)}
                    className="flex-1 px-4 flex items-center justify-between cursor-pointer hover:bg-black/[0.02] transition-colors h-full"
                  >
                    <span className={`text-[11px] font-medium ${selectedMethod ? "text-third" : "text-third/40"}`}>
                      {selectedMethod || "Contact Method"}
                    </span>
                    <ChevronDown className={`w-3.5 h-3.5 text-third/30 transition-transform duration-300 ${contactOpen ? "rotate-180" : ""}`} />
                  </div>
                  <button
                    onClick={() => {
                      const method = CONTACT_METHODS.find(m => m.name === selectedMethod);
                      if (method) window.open(method.link, "_blank");
                    }}
                    className="h-full px-8 bg-primary text-white text-[10px] font-black uppercase tracking-widest hover:bg-primary/90 transition-colors"
                  >
                    CONNECT
                  </button>
                </div>

                {contactOpen && (
                  <div className="absolute bottom-full mb-2 left-0 w-full bg-white border border-black/10 rounded-sm shadow-xl overflow-hidden z-50 py-1">
                    {CONTACT_METHODS.map((method) => (
                      <a
                        key={method.name}
                        href={method.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => {
                          setSelectedMethod(method.name);
                          setContactOpen(false);
                        }}
                        className="block w-full text-left px-4 py-2.5 text-[11px] font-bold text-third/70 hover:bg-primary hover:text-white transition-all uppercase tracking-tight"
                      >
                        {method.name}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </div>

          </div>
        </div>

        {/* Section 2: Trust & Partners */}
        <div className="p-8 md:p-10 border-r border-primary/20 flex flex-col gap-4">
          {/* Badge Image - Restored certifications.png per user request */}
          <div className="flex items-center justify-start">
            <img src="/certifications.png" alt="Trust and Certifications" className="w-[500px] md:w-[600px] h-auto object-contain max-w-none" />
          </div>

          <div className="space-y-2">
            <p className="text-[11px] font-bold text-third/60 uppercase tracking-tight">
              An ISO 27001:2022 and 9001:2015 Certified Company I Award Winning Customer Care & 24/7 Live Support
            </p>
            <LegalNumbers />
          </div>

          <div className="space-y-2 max-w-[600px] relative group pt-6">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-black text-third/80 uppercase tracking-[0.3em] block">MISSION & VISION</span>
              <span className="text-[8px] font-black text-third/20 uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">SWIPE OR SHIFT + SCROLL</span>
            </div>
            <div className="flex overflow-x-auto snap-x snap-mandatory hide-scrollbar gap-8 pb-1 cursor-grab active:cursor-grabbing">
              <style dangerouslySetInnerHTML={{
                __html: `.hide-scrollbar::-webkit-scrollbar { display: none; } .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }`
              }} />
              <div className="min-w-full snap-start">
                <p className="text-[10px] font-bold text-third/70 leading-relaxed text-left">
                  Whoez Group provides the complete operational framework for enterprise sovereignty by ensuring that ambitious visions are built with excellence and consistently evolved. We exist to eliminate every barrier to sovereignty from initial architecture to strategic market dominance making long term growth the only possible outcome. Our methodology guarantees that every foundation is secured and every strategy is hardened for global competition.
                </p>
              </div>
              <div className="min-w-full snap-start">
                <p className="text-[10px] font-bold text-third/70 leading-relaxed text-left">
                  Whoez Group will lead the global transition toward sovereign entrepreneurship where every visionary has access to the comprehensive execution and strategic evolution required to transform raw ambition into an enduring legacy. By establishing a new benchmark for operational success we empower entrepreneurs to govern their own future with absolute confidence and strategic precision in any market.
                </p>
              </div>
            </div>
            {/* Scroll Indicators */}
            <div className="flex gap-2 items-center">
              <div className="w-1.5 h-1.5 rounded-full bg-primary" />
              <div className="w-1.5 h-1.5 rounded-full bg-third opacity-20" />
            </div>
          </div>
        </div>

        {/* Section 3: Connect & Socials */}
        <div className="p-8 md:p-10 flex flex-col gap-10 bg-white">
          {/* Social Image & Clickable Zones */}
          {/* Social Icons - Upscaled further */}
          <div className="grid grid-cols-4 gap-4 w-fit">
            {[
              {
                label: "Facebook",
                url: "https://facebook.com/whoezgroup",
                icon: (
                  <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="currentColor">
                    <path d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978 1.602 0 2.703.096 2.703.096v3.154s-1.136-.028-2.203-.028c-1.323 0-1.733.741-1.733 1.86v2.476h3.504l-.447 3.666h-3.057v7.98H9.101z" />
                  </svg>
                )
              },
              {
                label: "LinkedIn",
                url: "https://linkedin.com/company/whoezgroup",
                icon: (
                  <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="currentColor">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                )
              },
              {
                label: "Instagram",
                url: "https://instagram.com/whoezgroup",
                icon: (
                  <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                  </svg>
                )
              },
              {
                label: "TikTok",
                url: "https://tiktok.com/@whoezgroup",
                icon: (
                  <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="currentColor">
                    <path d="M12.53.02C13.84 0 15.14.01 16.44 0c.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.06-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.9-.32-1.98-.23-2.8.35-.93.62-1.46 1.73-1.38 2.85.11.96.83 1.83 1.79 2.03.62.11 1.25.1 1.87-.04.85-.24 1.58-.87 1.86-1.71.18-.7.21-1.44.22-2.16V0h.03z" />
                  </svg>
                )
              },
              {
                label: "WhatsApp",
                url: "https://wa.me/9779700167212",
                icon: (
                  <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                )
              },
              {
                label: "X",
                url: "https://twitter.com/whoezgroup",
                icon: (
                  <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="currentColor">
                    <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932 6.064-6.932zm-1.293 19.494h2.039L6.482 3.239H4.293l13.315 17.408z" />
                  </svg>
                )
              },
              {
                label: "Behance",
                url: "https://behance.net/whoezgroup",
                icon: (
                  <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="currentColor">
                    <path d="M22 7h-7v-2h7v2zm-11.5 5c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0-5c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm-8.5 13.5v-13.5h5.5c1.1 0 2 .9 2 2s-.9 2-2 2h-2v1.5h2.5c1.1 0 2 .9 2 2s-.9 2-2 2h-6v4zm17.5-6.5c-1.1 0-2 .9-2 2h4c0-1.1-.9-2-2-2zm0-2.5c2.5 0 4.5 2 4.5 4.5s-2 4.5-4.5 4.5-4.5-2-4.5-4.5 2-4.5 4.5-4.5z" />
                  </svg>
                )
              },
              {
                label: "Website",
                url: "https://whoezgroup.com",
                icon: (
                  <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10" />
                    <line x1="2" y1="12" x2="22" y2="12" />
                    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                  </svg>
                )
              }
            ]
              .map(social => (
                <a
                  key={social.label}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 flex items-center justify-center rounded-lg border border-black/10 hover:border-primary hover:bg-black/[0.02] hover:scale-110 active:scale-95 transition-all duration-300 group shadow-sm bg-white"
                  aria-label={social.label}
                >
                  <div className="text-third group-hover:text-primary transition-colors">
                    {social.icon}
                  </div>
                </a>
              ))}
          </div>

          <div className="flex flex-col gap-5">
            <a href="https://maps.google.com/?q=Rangeli+Road,+Bhadrapur+-+4,+Jhapa,+Nepal" target="_blank" rel="noopener noreferrer" className="flex items-start gap-4 group cursor-pointer w-fit">
              <MapPin className="w-5 h-5 text-third group-hover:text-primary transition-colors shrink-0 mt-0.5" />
              <p className="text-[13px] font-bold text-third leading-relaxed group-hover:text-primary transition-colors">
                Rangeli Road, Bhadrapur - 4, Jhapa, Nepal
              </p>
            </a>
            <a href="tel:+9779700167212" className="flex items-center gap-4 group cursor-pointer w-fit">
              <Phone className="w-5 h-5 text-third group-hover:text-primary transition-colors shrink-0" />
              <span className="text-[13px] font-black text-third group-hover:text-primary transition-colors">+977-9700167212</span>
            </a>
            <a href="mailto:nepal@whoezgroup.com" className="flex items-center gap-4 group cursor-pointer w-fit">
              <Mail className="w-5 h-5 text-third group-hover:text-primary transition-colors shrink-0" />
              <span className="text-[13px] font-black text-third lowercase group-hover:text-primary transition-colors">nepal@whoezgroup.com</span>
            </a>
            <button
              className="mt-2 flex items-center gap-3 px-4 py-2 rounded-xl border border-black/10 hover:border-primary/30 hover:bg-black/[0.02] transition-all duration-300 group w-fit shadow-sm"
              style={{ backgroundColor: '#FDF8F8' }}
              onClick={() => window.open('https://janarojai.org', '_blank')}
            >
              <span className="text-[12px] font-bold text-third group-hover:text-primary transition-colors uppercase tracking-tight">You Can Donate For Cause</span>
            </button>
          </div>
        </div>
      </div>

      <BottomBar setActiveTab={setActiveTab} />
    </footer>
  );
};

export default Footer;
