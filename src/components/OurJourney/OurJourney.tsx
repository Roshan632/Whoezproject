"use client";

import React from "react";
import Link from "next/link";
import { ChevronDown, X, Check, ArrowRight, Shield, TrendingUp, TrendingDown, Users, Target, Search, Settings, Globe, Cpu } from "lucide-react";

interface OurJourneyProps {
    isDarkMode: boolean;
}

const OurJourney = ({ isDarkMode }: OurJourneyProps) => {
    return (
        <section className={`pb-4 transition-colors duration-500 overflow-x-hidden ${isDarkMode ? "bg-[#0a0a0a]" : "bg-white"}`}>


            {/* ── PART 1: THE ORIGIN (HERO SECTION) ──────────────────────────────── */}
            <div className={`w-full relative mb-1 pt-2 pb-2 md:pt-4 md:pb-3 px-4 md:px-8 flex flex-col items-center transition-colors duration-500 overflow-hidden ${isDarkMode ? "bg-[#0a0a0a] text-white" : "bg-white text-third"}`}>
                <div className={`absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(var(--primary),0.05)_0,transparent_100%)]`} />
                <span className={`text-[10px] font-black uppercase tracking-[0.4em] mb-1 z-10 relative ${isDarkMode ? "text-white/40" : "text-third/40"}`}>
                    OUR JOURNEY
                </span>

                <h2 className="text-[5.5vw] sm:text-[6vw] md:text-5xl lg:text-6xl font-black text-center mb-2 tracking-[-0.05em] w-full uppercase leading-[0.9] z-10 relative whitespace-nowrap">
                    The Origin of <span className={`text-transparent bg-clip-text bg-gradient-to-r ${isDarkMode ? "from-primary via-white to-primary" : "from-primary via-third to-primary"} opacity-90`}>Inevitability</span>
                </h2>

                <p className={`text-[3.8vw] md:text-2xl font-bold mb-4 text-center tracking-wide w-full leading-snug z-10 relative px-2 ${isDarkMode ? "text-white/60" : "text-third/60"}`}>
                    <span className="block">&quot;We didn&apos;t start a company.</span>
                    <span className="block">We built the infrastructure our own survival demanded.&quot;</span>
                </p>

                <div className="text-primary/60 animate-bounce z-10 relative">
                    <ChevronDown className="w-10 h-10" />
                </div>
            </div>

            <div className="max-w-6xl mx-auto flex flex-col items-center px-4 md:px-8">

                {/* ── PART 1A: THE ROCKEFELLER ORIGIN ──────────────────────────────── */}
                <div className="w-full mb-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
                        {/* LEFT COLUMN */}
                        <div className="space-y-3">
                            <h3 className={`text-lg md:text-xl font-black uppercase leading-[1.1] tracking-tight ${isDarkMode ? "text-white" : "text-third"}`}>
                                WE DID NOT BUILD FOR THE MARKET.<br />
                                <span className="text-primary">WE BUILT FOR REALITY.</span>
                            </h3>

                            <div className={`space-y-8 text-base md:text-lg font-medium leading-relaxed ${isDarkMode ? "text-white/70" : "text-third/70"}`}>
                                <p className={`font-bold text-xs md:text-sm border-l-[3px] border-primary pl-5 py-0.5 ${isDarkMode ? "bg-white/[0.02]" : "bg-black/[0.02]"} rounded-r-2xl`}>
                                    2025 - Present: Early client work one brutal realization.
                                </p>

                                <p className="font-bold">Most startup failures follow the same pattern:</p>

                                <ul className="space-y-5 font-bold border-l-2 border-black/10 dark:border-white/10 pl-8 ml-2 text-sm md:text-base">
                                    <li className="relative before:absolute before:-left-[2.35rem] before:top-2.5 before:w-3 before:h-3 before:bg-orange-500 before:rounded-full">
                                        <span className="text-orange-500">Legal vulnerabilities</span> that create delays and risk.
                                    </li>
                                    <li className="relative before:absolute before:-left-[2.35rem] before:top-2.5 before:w-3 before:h-3 before:bg-blue-500 before:rounded-full">
                                        <span className="text-blue-500">Technical debt</span> that breaks systems under scale.
                                    </li>
                                    <li className="relative before:absolute before:-left-[2.35rem] before:top-2.5 before:w-3 before:h-3 before:bg-green-600 before:rounded-full">
                                        <span className="text-green-600">Growth chaos</span> that burns budget without tracking.
                                    </li>
                                    <li className="relative before:absolute before:-left-[2.35rem] before:top-2.5 before:w-3 before:h-3 before:bg-purple-500 before:rounded-full">
                                        <span className="text-purple-500">Optimization blindness</span> that drives decisions without data.
                                    </li>
                                </ul>

                                <p className={`p-8 rounded-[2rem] border ${isDarkMode ? "bg-white/5 border-white/10" : "bg-third/5 border-black/5"} text-base md:text-lg leading-relaxed`}>
                                    The teams are not always incompetent.<br />
                                    The system is usually misaligned.<br />
                                    Work gets shipped.<br />
                                    Outcomes do not compound.
                                </p>

                                <p className="font-bold">When growth exposes weak foundations you have two choices:</p>

                                <div className="flex flex-col gap-4 pb-4 pt-1 !mt-2">
                                    <div className={`flex items-center gap-4 p-5 rounded-2xl border ${isDarkMode ? "border-white/10 bg-white/[0.02]" : "border-black/10 bg-black/[0.02]"}`}>
                                        <X className="text-primary w-6 h-6 shrink-0" />
                                        <span className={`font-bold ${isDarkMode ? "text-white/60 line-through decoration-primary/50" : "text-third/60 line-through decoration-primary/50"}`}>Blame the market and slow down</span>
                                    </div>
                                    <div className={`flex items-center gap-4 p-5 rounded-2xl border-2 border-primary bg-primary/10 shadow-[0_0_30px_rgba(var(--primary),0.15)]`}>
                                        <Check className="text-primary w-6 h-6 shrink-0" />
                                        <span className={`font-black text-[10px] md:text-sm whitespace-nowrap ${isDarkMode ? "text-white" : "text-third"}`}>Build the infrastructure the market refuses to provide</span>
                                    </div>
                                </div>

                                <p className="text-xl sm:text-2xl md:text-4xl font-black uppercase text-primary pt-0 !mt-1 tracking-widest text-center">
                                    WE CHOSE DISCIPLINE.
                                </p>
                            </div>
                        </div>

                        {/* RIGHT COLUMN */}
                        <div className="space-y-3">
                            <div className="mb-6 md:mb-8">
                                <h3 className={`text-sm sm:text-base md:text-xl font-black uppercase leading-[1.1] tracking-tight ${isDarkMode ? "text-white" : "text-third"}`}>
                                    THE WHOEZ ENGINE: <span className="text-primary">BUILT FOR DURABILITY</span><br />
                                    <span className={`text-sm md:text-base font-bold normal-case ${isDarkMode ? "text-white/60" : "text-third/60"} leading-[1.1]`}>
                                        Four integrated systems entrepreneurs need to scale with control:
                                    </span>
                                </h3>
                            </div>

                            <div className="space-y-6">
                                {/* System 1 */}
                                <div className={`p-6 md:p-8 rounded-3xl border-2 transition-all duration-300 hover:scale-[1.02] hover:-translate-y-1 ${isDarkMode ? "bg-white/[0.02] border-white/10 hover:border-orange-500/50 hover:bg-orange-500/5" : "bg-white border-black/5 hover:border-orange-500/50 hover:bg-orange-50/50 shadow-xl"}`}>
                                    <div className="flex flex-col md:flex-row gap-5 md:items-start mb-4">
                                        <div className="w-14 h-14 rounded-2xl bg-orange-500/10 flex flex-shrink-0 items-center justify-center">
                                            <span className="text-3xl">⚖️</span>
                                        </div>
                                        <div>
                                            <h4 className={`text-xl md:text-2xl font-black uppercase tracking-tight ${isDarkMode ? "text-white" : "text-third"}`}>LEGAL CONTROL</h4>
                                            <p className="text-orange-500 font-bold text-sm uppercase tracking-widest mt-1">Not lawyers on retainer.<br />A defensive foundation.</p>
                                        </div>
                                    </div>
                                    <p className={`text-base font-medium leading-relaxed ${isDarkMode ? "text-white/70" : "text-third/70"}`}>
                                        We set up contracts, IP, and compliance so your business can operate with confidence and reduce avoidable legal risk.
                                    </p>
                                </div>

                                {/* System 2 */}
                                <div className={`p-6 md:p-8 rounded-3xl border-2 transition-all duration-300 hover:scale-[1.02] hover:-translate-y-1 ${isDarkMode ? "bg-white/[0.02] border-white/10 hover:border-blue-500/50 hover:bg-blue-500/5" : "bg-white border-black/5 hover:border-blue-500/50 hover:bg-blue-50/50 shadow-xl"}`}>
                                    <div className="flex flex-col md:flex-row gap-5 md:items-start mb-4">
                                        <div className="w-14 h-14 rounded-2xl bg-blue-500/10 flex flex-shrink-0 items-center justify-center">
                                            <span className="text-3xl">⚙️</span>
                                        </div>
                                        <div>
                                            <h4 className={`text-xl md:text-2xl font-black uppercase tracking-tight ${isDarkMode ? "text-white" : "text-third"}`}>DIGITAL ARCHITECTURE</h4>
                                            <p className="text-blue-500 font-bold text-sm uppercase tracking-widest mt-1">Not MVPs.<br />Production-ready systems.</p>
                                        </div>
                                    </div>
                                    <p className={`text-base font-medium leading-relaxed ${isDarkMode ? "text-white/70" : "text-third/70"}`}>
                                        We build stable, scalable tech and operations so you don’t have to rewrite everything when growth hits.
                                    </p>
                                </div>

                                {/* System 3 */}
                                <div className={`p-6 md:p-8 rounded-3xl border-2 transition-all duration-300 hover:scale-[1.02] hover:-translate-y-1 ${isDarkMode ? "bg-white/[0.02] border-white/10 hover:border-green-500/50 hover:bg-green-500/5" : "bg-white border-black/5 hover:border-green-500/50 hover:bg-green-50/50 shadow-xl"}`}>
                                    <div className="flex flex-col md:flex-row gap-5 md:items-start mb-4">
                                        <div className="w-14 h-14 rounded-2xl bg-green-500/10 flex flex-shrink-0 items-center justify-center">
                                            <span className="text-3xl">📈</span>
                                        </div>
                                        <div>
                                            <h4 className={`text-xl md:text-2xl font-black uppercase tracking-tight ${isDarkMode ? "text-white" : "text-third"}`}>GROWTH INFRASTRUCTURE</h4>
                                            <p className="text-green-600 font-bold text-sm uppercase tracking-widest mt-1">Not ad campaigns.<br />Measurable acquisition.</p>
                                        </div>
                                    </div>
                                    <p className={`text-base font-medium leading-relaxed ${isDarkMode ? "text-white/70" : "text-third/70"}`}>
                                        We build tracking, funnels, and sales systems so you can see what’s working and scale what converts.
                                    </p>
                                </div>

                                {/* System 4 */}
                                <div className={`p-6 md:p-8 rounded-3xl border-2 transition-all duration-300 hover:scale-[1.02] hover:-translate-y-1 ${isDarkMode ? "bg-white/[0.02] border-white/10 hover:border-purple-500/50 hover:bg-purple-500/5" : "bg-white border-black/5 hover:border-purple-500/50 hover:bg-purple-50/50 shadow-xl"}`}>
                                    <div className="flex flex-col md:flex-row gap-5 md:items-start mb-4">
                                        <div className="w-14 h-14 rounded-2xl bg-purple-500/10 flex flex-shrink-0 items-center justify-center">
                                            <span className="text-3xl">🔬</span>
                                        </div>
                                        <div>
                                            <h4 className={`text-xl md:text-2xl font-black uppercase tracking-tight ${isDarkMode ? "text-white" : "text-third"}`}>OPTIMIZATION PROTOCOL</h4>
                                            <p className="text-purple-500 font-bold text-sm uppercase tracking-widest mt-1">Not guesswork.<br />Continuous improvement.</p>
                                        </div>
                                    </div>
                                    <p className={`text-base font-medium leading-relaxed ${isDarkMode ? "text-white/70" : "text-third/70"}`}>
                                        We create feedback loops and dashboards that turn data into better decisions week after week.
                                    </p>
                                </div>
                            </div>

                            <div className={`p-8 md:p-10 rounded-[2.5rem] border-2 border-primary bg-primary/5 shadow-2xl relative overflow-hidden group`}>
                                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 blur-[50px] -translate-y-1/2 translate-x-1/2 group-hover:bg-primary/40 transition-colors duration-500" />
                                <p className={`text-base md:text-lg font-bold leading-relaxed mb-6 relative z-10 ${isDarkMode ? "text-white" : "text-third"}`}>
                                    This isn’t a one-off project.<br />It’s infrastructure designed to compound so the business gets stronger as it grows.
                                </p>
                                <p className={`text-lg md:text-xl font-black uppercase leading-[1.3] relative z-10 ${isDarkMode ? "text-white/80" : "text-third/80"}`}>
                                    Not louder. Not busier. <br /><span className="text-primary">More controlled. More durable.</span>
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* ── VISUAL ELEMENT: THE CYCLE OF FAILURE → SOVEREIGNTY ──────────────── */}
                <div className="w-full flex justify-center mb-8">
                    <div className={`w-full max-w-6xl rounded-[3rem] pt-12 pb-6 md:pt-20 md:pb-8 px-6 md:px-8 border-2 relative overflow-hidden ${isDarkMode ? "bg-white/[0.02] border-white/10" : "bg-white border-black/5 shadow-2xl"}`}>
                        <div className="text-center mb-6 relative z-10">
                            <h3 className={`text-3xl md:text-5xl font-black uppercase tracking-tight ${isDarkMode ? "text-white" : "text-third"}`}>
                                THE ARCHITECTURE OF COMPOUNDING
                            </h3>
                            <p className="text-primary font-black mt-4 uppercase tracking-widest text-sm md:text-base border-2 border-primary/20 inline-block px-6 py-2 rounded-full bg-primary/5">
                                THE RANDOM PATH VS THE SYSTEM PATH
                            </p>
                        </div>

                        <div className="relative z-10">
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-12">
                                {/* The Death Spiral */}
                                <div className="space-y-8 relative">
                                    <div className="flex items-center justify-center gap-4 mb-10">
                                        <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center">
                                            <TrendingDown className="w-6 h-6 text-red-600" />
                                        </div>
                                        <h4 className="text-2xl font-black uppercase text-red-600 tracking-tight">Traditional Path</h4>
                                    </div>

                                    <div className={`p-8 md:p-10 rounded-[2.5rem] border-2 border-red-200 bg-red-50/30 relative`}>
                                        <div className="flex flex-col gap-4 relative z-10">
                                            {[
                                                "Idea", "Hire an agency", "Build fast",
                                                "Systems break under scale", "Growth stalls",
                                                "No tracking", "No improvement loop",
                                                "Budget leaks", "Team burns out", "Reset and repeat"
                                            ].map((step, i) => (
                                                <div key={i} className="flex flex-col items-center">
                                                    <div className={`px-4 py-2.5 rounded-xl text-[10px] md:text-sm font-bold text-center border-2 w-full max-w-[320px] transition-all hover:scale-105 ${i > 3 ? "bg-red-100 border-red-200 text-red-700" :
                                                        isDarkMode ? "bg-white/5 border-white/10 text-white/80" : "bg-white border-black/10 text-third/80"
                                                        }`}>
                                                        {step}
                                                    </div>
                                                    {i < 9 && <ChevronDown className="w-5 h-5 text-red-300 my-2" />}
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                {/* The Compounding Loop */}
                                <div className="space-y-8 relative">
                                    <div className="flex items-center justify-center gap-4 mb-10">
                                        <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
                                            <TrendingUp className="w-6 h-6 text-green-600" />
                                        </div>
                                        <h4 className="text-2xl font-black uppercase text-green-600 tracking-tight">SYSTEM PATH</h4>
                                    </div>

                                    <div className={`p-8 md:p-10 rounded-[2.5rem] border-2 border-primary/30 bg-primary/10 relative overflow-hidden shadow-[0_0_50px_rgba(var(--primary),0.05)]`}>
                                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(var(--primary),0.15)_0,transparent_100%)] animate-pulse" />

                                        <div className="flex flex-col gap-4 relative z-10">
                                            {[
                                                "Idea", "Set the legal foundation", "Build a scalable system",
                                                "Launch with tracking and process", "Measure weekly",
                                                "Improve continuously", "Operations get stronger",
                                                "Growth becomes predictable", "The business becomes durable"
                                            ].map((step, i) => (
                                                <div key={i} className="flex flex-col items-center group">
                                                    <div className={`px-4 py-2.5 rounded-xl text-[10px] md:text-sm font-bold text-center border-2 w-full max-w-[320px] transition-all duration-300 ${i > 4 ? "bg-primary text-white border-primary shadow-[0_0_20px_rgba(var(--primary),0.4)] scale-105 group-hover:scale-110" :
                                                        "bg-white/10 border-primary/30 text-primary backdrop-blur-sm group-hover:bg-primary/20 group-hover:scale-105"
                                                        }`}>
                                                        {step}
                                                    </div>
                                                    {i < 8 && <ChevronDown className="w-5 h-5 text-primary/60 my-2 animate-bounce" />}
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* ── PART 2: THE PROBLEM (BRUTAL HONESTY) ────────────────────────── */}
                <div className="w-full mb-16 relative">
                    {/* Background Accent */}
                    <div className="absolute inset-0 bg-[#fff5f5] -skew-y-2 rounded-[3rem] -z-10" />

                    <div className="pt-12 pb-8 md:pt-20 md:pb-8 px-8 flex flex-col items-center">
                        <div className="text-center mb-8">
                            <h2 className={`text-[3.2vw] sm:text-[3.5vw] md:text-4xl lg:text-5xl font-black mb-6 uppercase tracking-tighter text-primary whitespace-nowrap`}>
                                THE INDUSTRY THAT PROFITS FROM YOUR FAILURE
                            </h2>
                            <p className={`text-[1.8vw] sm:text-[2vw] md:text-base lg:text-lg font-bold mx-auto leading-relaxed ${isDarkMode ? "text-white/80" : "text-third/80"} whitespace-nowrap`}>
                                Across 47 countries, one pattern repeated: Brilliant founders died in predictable ways.
                            </p>
                        </div>

                        {/* Three Column Layout */}
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 w-full mb-24">

                            {/* Column 1 */}
                            <div className={`p-8 rounded-[2rem] border-2 transition-all duration-500 flex flex-col h-full ${isDarkMode ? "bg-white/[0.02] border-primary/20 hover:border-primary/50" : "bg-white border-primary/10 shadow-xl hover:border-primary/30"}`}>
                                <h3 className={`text-[4vw] md:text-xl font-black uppercase tracking-tight whitespace-nowrap mb-2 ${isDarkMode ? "text-white" : "text-third"}`}>THE VENDOR BLAME GAME</h3>
                                <h4 className={`text-sm font-bold uppercase tracking-widest text-primary mb-6`}>ACCOUNTABILITY THEATRE</h4>

                                <div className="space-y-6 flex-1">
                                    <div>
                                        <p className={`text-xs font-black uppercase mb-2 ${isDarkMode ? "text-white/40" : "text-third/40"}`}>What They Say:</p>
                                        <ul className={`text-sm font-medium space-y-2 ${isDarkMode ? "text-white/60" : "text-third/60"}`}>
                                            <li>&quot;We&apos;ll build your dream&quot;</li>
                                            <li>&quot;Agile methodology&quot;</li>
                                            <li>&quot;Stakeholder-driven process&quot;</li>
                                        </ul>
                                    </div>
                                    <div>
                                        <p className={`text-xs font-black uppercase mb-2 ${isDarkMode ? "text-white/40" : "text-third/40"}`}>What Actually Happens:</p>
                                        <ul className={`text-sm font-medium space-y-2 ${isDarkMode ? "text-white/60" : "text-third/60"}`}>
                                            <li><span className={isDarkMode ? "text-white/80" : "text-third/80"}>Legal:</span> &quot;Not our fault devs ignored compliance&quot;</li>
                                            <li><span className={isDarkMode ? "text-white/80" : "text-third/80"}>Devs:</span> &quot;Not our fault designers gave bad specs&quot;</li>
                                            <li><span className={isDarkMode ? "text-white/80" : "text-third/80"}>Designers:</span> &quot;Not our fault client changed requirements&quot;</li>
                                            <li><span className={isDarkMode ? "text-white/80" : "text-third/80"}>Growth:</span> &quot;Not our fault product has bad UX&quot;</li>
                                        </ul>
                                    </div>
                                    <div className={`p-4 rounded-xl border-l-4 border-primary ${isDarkMode ? "bg-primary/10" : "bg-primary/5"}`}>
                                        <p className={`text-sm font-bold ${isDarkMode ? "text-primary/80" : "text-primary/90"}`}>
                                            Result: You pay 5 vendors, none take responsibility, your company dies from integration hell.
                                        </p>
                                    </div>
                                </div>
                                <div className="mt-8 pt-6 border-t border-primary/20">
                                    <p className={`text-sm font-black italic ${isDarkMode ? "text-white" : "text-third"}`}>
                                        The Truth: Fragmented vendors CANNOT build unified infrastructure. It&apos;s not incompetence. It&apos;s architectural impossibility.
                                    </p>
                                </div>
                            </div>

                            {/* Column 2 */}
                            <div className={`p-8 rounded-[2rem] border-2 transition-all duration-500 flex flex-col h-full ${isDarkMode ? "bg-white/[0.02] border-primary/20 hover:border-primary/50" : "bg-white border-primary/10 shadow-xl hover:border-primary/30"}`}>
                                <h3 className={`text-[4vw] md:text-xl font-black uppercase tracking-tight whitespace-nowrap mb-2 ${isDarkMode ? "text-white" : "text-third"}`}>THE EXTRACTION MODEL</h3>
                                <h4 className={`text-sm font-bold uppercase tracking-widest text-primary mb-6`}>OPTIMIZED FOR THEIR SURVIVAL, NOT YOURS</h4>

                                <div className="space-y-6 flex-1">
                                    <div>
                                        <p className={`text-xs font-black uppercase mb-2 ${isDarkMode ? "text-white/40" : "text-third/40"}`}>The Agency Business Model:</p>
                                        <ul className={`text-sm font-medium space-y-2 ${isDarkMode ? "text-white/60" : "text-third/60"}`}>
                                            <li>More hours billed = <span className="text-primary font-bold">More revenue</span></li>
                                            <li>Scope creep = <span className="text-primary font-bold">More profit</span></li>
                                            <li>Technical debt = <span className="text-primary font-bold">Future retainer contracts</span></li>
                                            <li>Your success = <span className="text-primary font-bold">Their contract ends</span></li>
                                        </ul>
                                    </div>
                                    <div>
                                        <p className={`text-xs font-black uppercase mb-2 ${isDarkMode ? "text-white/40" : "text-third/40"}`}>Translation:</p>
                                        <ul className={`text-sm font-medium space-y-2 ${isDarkMode ? "text-white/60" : "text-third/60"}`}>
                                            <li>Incentivized to <span className="font-bold">overcomplicate</span> (more billable hours)</li>
                                            <li>Incentivized to <span className="font-bold">under-document</span> (you stay dependent)</li>
                                            <li>Incentivized to <span className="font-bold">build disposable code</span> (you need rebuilds)</li>
                                            <li>Incentivized to <span className="font-bold">avoid training</span> your team (you can&apos;t go internal)</li>
                                        </ul>
                                    </div>
                                </div>
                                <div className="mt-8 pt-6 border-t border-primary/20">
                                    <p className={`text-sm font-black italic mb-2 text-primary`}>
                                        The Brutal Math: If they build infrastructure so good you don&apos;t need them anymore, they lose their biggest client (you).
                                    </p>
                                    <p className={`text-xs font-bold uppercase ${isDarkMode ? "text-white/40" : "text-third/40"}`}>
                                        This isn&apos;t conspiracy. It&apos;s misaligned incentives.
                                    </p>
                                </div>
                            </div>

                            {/* Column 3 */}
                            <div className={`p-8 rounded-[2rem] border-2 transition-all duration-500 flex flex-col h-full ${isDarkMode ? "bg-white/[0.02] border-primary/20 hover:border-primary/50" : "bg-white border-primary/10 shadow-xl hover:border-primary/30"}`}>
                                <h3 className={`text-[4vw] md:text-xl font-black uppercase tracking-tight whitespace-nowrap mb-2 ${isDarkMode ? "text-white" : "text-third"}`}>DISPOSABLE FOUNDER</h3>
                                <h4 className={`text-sm font-bold uppercase tracking-widest text-primary mb-6`}>THE SYSTEM THAT EATS AMBITION</h4>

                                <div className="space-y-6 flex-1">
                                    <div>
                                        <p className={`text-xs font-black uppercase mb-2 ${isDarkMode ? "text-white/40" : "text-third/40"}`}>The Pattern (2,400+ Founders):</p>
                                        <ul className={`text-sm font-medium space-y-3 ${isDarkMode ? "text-white/60" : "text-third/60"}`}>
                                            <li><span className={`font-black ${isDarkMode ? "text-white" : "text-third"}`}>YEAR 1:</span> Raise $200K, hire agency, build MVP</li>
                                            <li><span className={`font-black ${isDarkMode ? "text-white" : "text-third"}`}>YEAR 2:</span> Technical debt surfaces, rebuild costs $400K, raise again</li>
                                            <li><span className={`font-black ${isDarkMode ? "text-white" : "text-third"}`}>YEAR 3:</span> Growth plateaus, marketing agency burns remaining capital</li>
                                            <li><span className={`font-black ${isDarkMode ? "text-white" : "text-third"}`}>YEAR 4:</span> Company collapses, founder returns to employment</li>
                                        </ul>
                                    </div>
                                    <div className={`p-4 rounded-xl border border-primary/20 ${isDarkMode ? "bg-white/5" : "bg-black/5"}`}>
                                        <p className={`text-sm font-bold mb-2 ${isDarkMode ? "text-white" : "text-third"}`}>
                                            <span className="text-primary">Agency Outcome:</span> Paid $600K+, moves to next client
                                        </p>
                                        <p className={`text-sm font-bold ${isDarkMode ? "text-white" : "text-third"}`}>
                                            <span className="text-primary">Founder Outcome:</span> Personal bankruptcy, emotional trauma, wasted 4 years
                                        </p>
                                    </div>
                                </div>
                                <div className="mt-8 pt-6 border-t border-primary/20 space-y-2">
                                    <p className={`text-xs font-medium italic ${isDarkMode ? "text-white/60" : "text-third/60"}`}>
                                        Agency: &quot;Hey, we delivered what they asked for.&quot; (Technically true)
                                    </p>
                                    <p className={`text-xs font-medium italic ${isDarkMode ? "text-white/60" : "text-third/60"}`}>
                                        Founder: &quot;I did everything right. The market just wasn&apos;t ready.&quot; (Tragically false)
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* The Truth Box */}
                        <div className={`w-full max-w-5xl pt-12 pb-10 md:pt-20 md:pb-14 px-4 sm:px-10 md:px-14 rounded-[3rem] border-2 text-center space-y-8 ${isDarkMode ? "bg-primary/10 border-primary/30" : "bg-primary/5 border-primary/20 shadow-xl"}`}>
                            <h3 className={`text-2xl font-black uppercase tracking-[0.2em] text-primary`}>
                                THE TRUTH NOBODY SAYS:
                            </h3>
                            <p className={`text-[4.5vw] md:text-2xl lg:text-3xl font-black leading-tight w-full px-1 ${isDarkMode ? "text-white" : "text-third"}`}>
                                90% of startup failures are NOT market failures. <br />
                                <span className="text-primary text-[3vw] sm:text-[2.8vw] md:text-xl lg:text-2xl font-black block mt-2 whitespace-normal md:whitespace-nowrap">They are infrastructure failures disguised as market failures.</span>
                            </p>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left max-w-4xl mx-auto mt-8">
                                <div className="flex items-start gap-4">
                                    <X className="w-6 h-6 text-primary shrink-0" />
                                    <p className={`text-base font-bold ${isDarkMode ? "text-white/80" : "text-third/80"}`}>
                                        Bad product? <span className="text-primary font-black uppercase text-sm ml-2">Infrastructure failure</span><br />
                                        <span className="text-sm font-normal opacity-70">(you couldn&apos;t iterate fast enough)</span>
                                    </p>
                                </div>
                                <div className="flex items-start gap-4">
                                    <X className="w-6 h-6 text-primary shrink-0" />
                                    <p className={`text-base font-bold ${isDarkMode ? "text-white/80" : "text-third/80"}`}>
                                        No customers? <span className="text-primary font-black uppercase text-sm ml-2">Infrastructure failure</span><br />
                                        <span className="text-sm font-normal opacity-70">(your growth systems didn&apos;t compound)</span>
                                    </p>
                                </div>
                                <div className="flex items-start gap-4">
                                    <X className="w-6 h-6 text-primary shrink-0" />
                                    <p className={`text-base font-bold ${isDarkMode ? "text-white/80" : "text-third/80"}`}>
                                        Ran out of money? <span className="text-primary font-black uppercase text-sm ml-2">Infrastructure failure</span><br />
                                        <span className="text-sm font-normal opacity-70">(your optimization was blind)</span>
                                    </p>
                                </div>
                                <div className="flex items-start gap-4">
                                    <X className="w-6 h-6 text-primary shrink-0" />
                                    <p className={`text-base font-bold ${isDarkMode ? "text-white/80" : "text-third/80"}`}>
                                        Got sued? <span className="text-primary font-black uppercase text-sm ml-2">Infrastructure failure</span><br />
                                        <span className="text-sm font-normal opacity-70">(your legal foundation had gaps)</span>
                                    </p>
                                </div>
                            </div>

                            <div className="pt-8 border-t border-primary/20">
                                <p className={`text-[3.8vw] md:text-xl lg:text-2xl font-black italic w-full px-1 ${isDarkMode ? "text-white" : "text-third"}`}>
                                    <span className="block">The market didn&apos;t reject you.</span>
                                    <span className="block text-primary">Your infrastructure couldn&apos;t deliver on your vision.</span>
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* ── VISUAL ELEMENT: THE DEATH TIMELINE ──────────────── */}
                <div className="w-full pt-12 pb-8 md:pt-20 md:pb-12 flex flex-col items-center px-4 md:px-8">
                    <h3 className={`text-[6vw] md:text-3xl lg:text-5xl font-black uppercase mb-8 text-center whitespace-nowrap w-full ${isDarkMode ? "text-white" : "text-third"}`}>
                        THE DEATH TIMELINE
                        <span className="block text-[3vw] md:text-lg mt-4 text-primary tracking-widest whitespace-nowrap">Average Startup Collapse</span>
                    </h3>

                    <div className="max-w-4xl w-full relative">
                        {/* Timeline Line */}
                        <div className="absolute left-1/2 md:left-1/2 top-0 bottom-0 w-1 bg-primary/80 rounded-full -translate-x-1/2" />

                        <div className="space-y-12">
                            {[
                                {
                                    months: "MONTH 0-6",
                                    title: "Honeymoon Phase",
                                    color: "text-green-600/70",
                                    bg: "bg-green-600/70",
                                    border: isDarkMode ? "border-green-600/20" : "border-green-600/30",
                                    items: [
                                        "Exciting MVP builds, founder optimism peaks",
                                        "Agency delivers on time (because requirements are simple)"
                                    ]
                                },
                                {
                                    months: "MONTH 7-12",
                                    title: "Cracks Appear",
                                    color: "text-amber-500/80",
                                    bg: "bg-amber-500/80",
                                    border: isDarkMode ? "border-amber-500/20" : "border-amber-500/30",
                                    items: [
                                        "MVP needs features, codebase is spaghetti",
                                        "\"Quick fixes\" compound into technical debt",
                                        "Original devs leave, new devs say \"we need to rebuild\""
                                    ]
                                },
                                {
                                    months: "MONTH 13-18",
                                    title: "The Scramble",
                                    color: "text-orange-600/90",
                                    bg: "bg-orange-600/90",
                                    border: isDarkMode ? "border-orange-600/20" : "border-orange-600/30",
                                    items: [
                                        "Rebuilding while trying to grow",
                                        "Marketing campaigns launch on broken infrastructure",
                                        "Customer acquisition cost explodes (product can't convert)",
                                        "Investors lose confidence"
                                    ]
                                },
                                {
                                    months: "MONTH 19-24",
                                    title: "The Death Spiral",
                                    color: "text-red-600",
                                    bg: "bg-red-600",
                                    border: isDarkMode ? "border-red-600/20" : "border-red-600/30",
                                    items: [
                                        "Technical debt now 60%+ of codebase",
                                        "Every feature takes 3x longer than projected",
                                        "Team morale collapses",
                                        "Founder burnout"
                                    ]
                                },
                                {
                                    months: "MONTH 25-30",
                                    title: "The Inevitable End",
                                    color: "text-red-700",
                                    bg: "bg-red-700",
                                    border: isDarkMode ? "border-red-700/20" : "border-red-700/30",
                                    items: [
                                        "Out of capital",
                                        "Out of time",
                                        "Out of options",
                                        "Company shut down"
                                    ]
                                }
                            ].map((phase, i) => (
                                <div key={i} className={`relative flex flex-col md:flex-row items-center md:items-start md:justify-between group w-full ${i % 2 === 0 ? "md:flex-row-reverse" : ""}`}>

                                    {/* Mobile: card stacked above dot / Desktop: side card */}
                                    {/* Content Box */}
                                    <div className={`w-full md:w-[45%] p-6 rounded-2xl border-2 transition-all duration-300 hover:-translate-y-1 mb-3 md:mb-0 md:ml-0 ${isDarkMode ? `bg-white/[0.02] ${phase.border}` : `bg-white ${phase.border} shadow-lg`}`}>
                                        <div className={`text-xs font-black tracking-widest mb-2 ${phase.color}`}>{phase.months}</div>
                                        <h4 className={`text-xl font-black mb-4 uppercase ${isDarkMode ? "text-white" : "text-third"}`}>{phase.title}</h4>
                                        <ul className="space-y-3">
                                            {phase.items.map((item, j) => (
                                                <li key={j} className="flex items-start gap-2">
                                                    <ArrowRight className={`w-4 h-4 mt-1 shrink-0 ${phase.color}`} />
                                                    <span className={`text-sm font-medium ${isDarkMode ? "text-white/70" : "text-third/70"}`}>{item}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                    {/* Timeline Dot — centered on mobile, absolute on desktop */}
                                    <div className="w-full flex justify-center md:block md:w-auto md:absolute md:left-1/2 md:-translate-x-1/2 md:mt-6">
                                        <div className="w-6 h-6 rounded-full border-4 border-[#0a0a0a] bg-white z-10 shadow-[0_0_15px_rgba(0,0,0,0.5)] flex-shrink-0">
                                            <div className={`w-full h-full rounded-full ${phase.bg} animate-pulse`} />
                                        </div>
                                    </div>

                                </div>
                            ))}
                        </div>

                        {/* Outcomes Box */}
                        <div className="mt-8 relative z-10 w-full max-w-2xl mx-auto px-4">
                            <div className={`p-8 rounded-[2rem] border-2 border-primary/40 text-center ${isDarkMode ? "bg-primary/10 backdrop-blur-md" : "bg-primary/5 shadow-2xl backdrop-blur-md"}`}>
                                <h4 className="text-xl font-black mb-6 uppercase text-primary tracking-widest">THE FINAL SCORE</h4>
                                <div className="space-y-4">
                                    <div className="flex flex-col md:flex-row items-center justify-center gap-4 p-4 rounded-xl bg-black/5 dark:bg-white/5">
                                        <span className={`font-black uppercase tracking-wider ${isDarkMode ? "text-white/60" : "text-third/60"}`}>AGENCY OUTCOME:</span>
                                        <span className={`font-bold ${isDarkMode ? "text-white" : "text-third"}`}>Paid in full, moves to next client</span>
                                    </div>
                                    <div className="flex flex-col md:flex-row items-center justify-center gap-4 p-4 rounded-xl bg-primary/10 border border-primary/20">
                                        <span className="font-black uppercase tracking-wider text-primary">FOUNDER OUTCOME:</span>
                                        <span className={`font-bold ${isDarkMode ? "text-white" : "text-third"}`}>Personal bankruptcy, emotional trauma</span>
                                    </div>
                                </div>

                                <button className="mt-8 px-8 py-4 bg-primary hover:bg-primary/90 text-white font-black uppercase tracking-widest rounded-full transition-transform hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(var(--primary),0.4)]">
                                    This Will Not Happen to You
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* ── THE SIX STRUCTURAL FAILURES ─────────────────────── */}
                <div className="w-full pt-12 pb-20 md:pt-20 md:pb-32 flex flex-col items-center">
                    <div className="text-center mb-12 w-full flex flex-col items-center px-4">
                        <div className="flex justify-center w-full">
                            <h2 className={`text-[2.8vw] sm:text-[3.3vw] md:text-4xl lg:text-5xl font-black mb-4 uppercase tracking-tighter whitespace-nowrap text-center ${isDarkMode ? "text-white" : "text-third"}`}>
                                THE SIX STRUCTURAL FAILURES OF THE AGENCY MODEL
                            </h2>
                        </div>
                        <p className={`text-lg md:text-xl font-medium ${isDarkMode ? "text-white/60" : "text-third/60"}`}>
                            It&apos;s not bad luck. It&apos;s systemic.
                        </p>
                    </div>
                </div>

                <div className="max-w-6xl mx-auto px-4 md:px-8 w-full">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
                        {[
                            {
                                title: "TRANSPARENCY WAS THEATRE",
                                promised: "\"Daily standups, weekly reports, full visibility into progress.\"",
                                reality: [
                                    "Reports that measure activity (hours worked), not outcomes (value delivered)",
                                    "Jira boards showing \"90% complete\" for 6 months straight",
                                    "Technical jargon designed to obscure problems, not clarify them"
                                ],
                                whyFails: "True transparency requires showing clients the QUALITY of work (code debt %, test coverage, vulnerabilities). Agencies don't want you to see that.",
                                whoezStd: "Every client gets real-time dashboards showing Control metrics (technical debt), Expansion metrics (user growth), and Reach metrics (acquisition cost). No vanity metrics."
                            },
                            {
                                title: "ETHICS WERE NEGOTIABLE",
                                promised: "\"We're your partner in success.\"",
                                reality: [
                                    "Recommending overpriced solutions due to vendor kickback deals",
                                    "Adding unnecessary features to inflate project scope",
                                    "Under-documenting code to keep you dependent",
                                    "Hiring junior developers, billing senior rates"
                                ],
                                whyFails: "When your revenue model is \"maximize billable hours,\" ethical behavior becomes a profit liability.",
                                whoezStd: "We deploy infrastructure we already built for ourselves. We can't scam you without scamming ourselves. Our ethics are aligned because our infrastructure is shared."
                            },
                            {
                                title: "DELIVERY WAS COMPROMISED",
                                promised: "\"12-week delivery timeline.\"",
                                reality: [
                                    "Week 12: \"We need another 6 weeks for unexpected complexity\"",
                                    "Week 18: \"We're 95% done, just some minor polish\"",
                                    "Week 26: \"We delivered! (But it crashes under load and has no tests)\""
                                ],
                                whyFails: "Agencies estimate based on perfect conditions (no bugs, no scope changes). Reality is never perfect.",
                                whoezStd: "90-day delivery guarantee for Tier 2, or 50% refund. We can guarantee this because your MVP is a configuration of our existing battle-tested engine, not a greenfield build."
                            },
                            {
                                title: "CODE QUALITY WAS INVISIBLE",
                                promised: "\"Industry best practices, clean code, scalable architecture.\"",
                                reality: [
                                    "No automated tests (breaks every time you add a feature)",
                                    "No documentation (only the original dev understands it)",
                                    "No security audits (you discover vulnerabilities after you're hacked)",
                                    "No scalability planning (crashes when you hit 1,000 users)"
                                ],
                                whyFails: "Quality is expensive. Agencies maximize profit by cutting what you can't see (internal code structure).",
                                whoezStd: "Tier 2+ projects include: Automated test coverage >80%, Third-party security audit, Tech debt score <15%, and Load tested to 10x your projected scale. No hidden debt."
                            },
                            {
                                title: "GUIDANCE WAS GENERIC",
                                promised: "\"Strategic consulting, expert advice, industry insights.\"",
                                reality: [
                                    "Recycled advice from blog posts",
                                    "\"Best practices\" that don't apply to your context",
                                    "Junior account managers pretending to be strategic advisors",
                                    "Recommendations that conveniently require hiring them for more work"
                                ],
                                whyFails: "True strategic guidance requires the advisor to have skin in your game. Agencies are paid either way.",
                                whoezStd: "We're not consultants giving theoretical advice. We're operators deploying systems we use ourselves. When we recommend architecture, it's what runs our own $1.2B GMV platform."
                            },
                            {
                                title: "PLANNING WAS SHORT-TERM",
                                promised: "\"We'll build your MVP and set you up for growth.\"",
                                reality: [
                                    "An MVP that can't scale beyond 5,000 users without complete rebuild",
                                    "No consideration for future features (requires rewriting core systems)",
                                    "No legal IP protection (you discover ownership issues during fundraising)",
                                    "No analytics infrastructure (you're flying blind on user behavior)"
                                ],
                                whyFails: "Agencies optimize for winning the project (lowest bid, fastest delivery). Longterm success is your problem, not theirs.",
                                whoezStd: "Every system is designed for 10x scale from day one. Legal structures include IP protection for fundraising. We are deploying infrastructure that outlives us both."
                            }
                        ].map((failure, i) => (
                            <div key={i} className={`p-8 rounded-[2rem] border-2 transition-all duration-500 hover:-translate-y-1 ${isDarkMode ? "bg-white/[0.02] border-white/10 hover:border-primary/40" : "bg-white border-black/5 hover:border-primary/30 shadow-xl"}`}>
                                <div className="flex items-start justify-between border-b pb-4 mb-6 relative">
                                    <div className={`absolute bottom-0 left-0 w-1/3 h-[2px] bg-primary`} />
                                    <h3 className={`text-[3.5vw] md:text-base font-black uppercase whitespace-nowrap overflow-hidden text-ellipsis ${isDarkMode ? "text-white" : "text-third"}`}>
                                        <span className="text-primary mr-2">FAILURE {i + 1}:</span>
                                        {failure.title}
                                    </h3>
                                    <X className="w-8 h-8 text-primary/30 -mt-2 -mr-2" />
                                </div>

                                <div className="space-y-6">
                                    {/* Promised vs Reality */}
                                    <div className="grid grid-cols-1 gap-4">
                                        <div className={`p-4 rounded-xl border-l-4 border-primary/50 ${isDarkMode ? "bg-white/5" : "bg-black/5"}`}>
                                            <p className={`text-xs font-black uppercase mb-1 ${isDarkMode ? "text-white/40" : "text-third/40"}`}>What They Promised:</p>
                                            <p className={`text-sm italic font-medium ${isDarkMode ? "text-white/80" : "text-third/80"}`}>{failure.promised}</p>
                                        </div>
                                        <div className={`p-4 rounded-xl border-l-4 border-primary/50 ${isDarkMode ? "bg-white/5" : "bg-black/5"}`}>
                                            <p className={`text-xs font-black uppercase mb-2 ${isDarkMode ? "text-white/40" : "text-third/40"}`}>What You Got:</p>
                                            <ul className={`text-sm font-medium space-y-2 ${isDarkMode ? "text-white/80" : "text-third/80"}`}>
                                                {failure.reality.map((item, j) => (
                                                    <li key={j} className="flex items-start gap-2">
                                                        <span className="text-primary mt-0.5">•</span>
                                                        <span>{item}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    </div>

                                    {/* Why it Fails Box */}
                                    <div className={`p-4 rounded-xl text-center ${isDarkMode ? "bg-primary/10 border border-primary/20" : "bg-primary/5 border border-primary/20"}`}>
                                        <p className={`text-xs font-black uppercase text-primary mb-1`}>Why It Fails:</p>
                                        <p className={`text-sm font-bold ${isDarkMode ? "text-primary/60" : "text-primary/80"}`}>{failure.whyFails}</p>
                                    </div>

                                    {/* The Whoez Standard */}
                                    <div className={`p-5 rounded-xl border-2 ${isDarkMode ? "bg-primary/5 border-primary/20" : "bg-primary/5 border-primary/30"}`}>
                                        <div className="flex items-center gap-2 mb-2">
                                            <Shield className="w-4 h-4 text-primary" />
                                            <p className={`text-xs font-black uppercase tracking-widest text-primary`}>The Whoez Standard</p>
                                        </div>
                                        <p className={`text-sm font-bold leading-relaxed ${isDarkMode ? "text-white" : "text-third"}`}>
                                            {failure.whoezStd}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* ── VISUAL ELEMENT: THE DIVERGENCE POINT ────────────── */}
                <div className="w-full pt-12 pb-32 md:pt-20 md:pb-48 flex flex-col items-center">
                    <h3 className={`text-3xl md:text-5xl font-black uppercase mb-16 text-center tracking-tight ${isDarkMode ? "text-white" : "text-third"}`}>
                        THE DIVERGENCE POINT
                        <span className="block text-lg mt-4 text-primary tracking-widest">MONTH 12 AFTER LAUNCH</span>
                    </h3>

                    <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-8">
                        {/* Agency Built */}
                        <div className={`p-10 rounded-[3rem] border-2 flex flex-col relative overflow-hidden ${isDarkMode ? "bg-white/[0.02] border-primary/20" : "bg-white border-primary/20 shadow-xl"}`}>
                            <div className="absolute top-0 right-0 p-8 opacity-10">
                                <TrendingDown className="w-32 h-32 text-primary" />
                            </div>

                            <h4 className={`text-2xl font-black uppercase mb-8 pb-4 border-b border-primary/20 ${isDarkMode ? "text-primary" : "text-primary"}`}>
                                AGENCY-BUILT COMPANY
                            </h4>

                            <div className="space-y-6 z-10 font-mono text-sm md:text-base">
                                <div className="flex items-center gap-4">
                                    <span className={isDarkMode ? "text-white/40" : "text-third/40"}>├─</span>
                                    <span className={isDarkMode ? "text-white/60" : "text-third/60"}>Technical debt:</span>
                                    <span className="font-bold text-primary">60%</span>
                                </div>
                                <div className="flex items-center gap-4">
                                    <span className={isDarkMode ? "text-white/40" : "text-third/40"}>├─</span>
                                    <span className={isDarkMode ? "text-white/60" : "text-third/60"}>Rebuilding:</span>
                                    <span className={`font-bold ${isDarkMode ? "text-white" : "text-third"}`}>Discussions underway</span>
                                </div>
                                <div className="flex items-center gap-4">
                                    <span className={isDarkMode ? "text-white/40" : "text-third/40"}>├─</span>
                                    <span className={isDarkMode ? "text-white/60" : "text-third/60"}>Customer Acquisition Cost:</span>
                                    <span className="font-bold text-primary flex items-center gap-1">Increasing <TrendingUp className="w-4 h-4" /></span>
                                </div>
                                <div className="flex items-center gap-4">
                                    <span className={isDarkMode ? "text-white/40" : "text-third/40"}>├─</span>
                                    <span className={isDarkMode ? "text-white/60" : "text-third/60"}>Founder State:</span>
                                    <span className={`font-bold ${isDarkMode ? "text-white" : "text-third"}`}>Stressed, considering pivot</span>
                                </div>
                                <div className="flex items-center gap-4">
                                    <span className={isDarkMode ? "text-white/40" : "text-third/40"}>└─</span>
                                    <span className={isDarkMode ? "text-white/60" : "text-third/60"}>Agency Status:</span>
                                    <span className="font-bold text-third/50 bg-black/10 dark:bg-white/10 px-2 py-1 rounded text-xs">Moved to next client</span>
                                </div>
                            </div>
                        </div>

                        {/* Whoez Built */}
                        <div className={`p-10 rounded-[3rem] border-2 flex flex-col relative overflow-hidden ${isDarkMode ? "bg-primary/5 border-primary/30 shadow-[0_0_30px_rgba(var(--primary),0.1)]" : "bg-primary/5 border-primary/40 shadow-[0_0_30px_rgba(var(--primary),0.2)]"}`}>
                            <div className="absolute top-0 right-0 p-8 opacity-10">
                                <TrendingUp className="w-32 h-32 text-primary" />
                            </div>

                            <h4 className={`text-2xl font-black uppercase mb-8 pb-4 border-b border-primary/20 text-primary`}>
                                WHOEZ-BUILT COMPANY
                            </h4>

                            <div className="space-y-6 z-10 font-mono text-sm md:text-base">
                                <div className="flex items-center gap-4">
                                    <span className="text-primary/40">├─</span>
                                    <span className={isDarkMode ? "text-white/60" : "text-third/60"}>Technical debt:</span>
                                    <span className="font-bold text-primary">&lt;15%</span>
                                </div>
                                <div className="flex items-center gap-4">
                                    <span className="text-primary/40">├─</span>
                                    <span className={isDarkMode ? "text-white/60" : "text-third/60"}>Shipping Velocity:</span>
                                    <span className={`font-bold ${isDarkMode ? "text-white" : "text-third"}`}>New features weekly</span>
                                </div>
                                <div className="flex items-center gap-4">
                                    <span className="text-primary/40">├─</span>
                                    <span className={isDarkMode ? "text-white/60" : "text-third/60"}>Customer Acquisition Cost:</span>
                                    <span className="font-bold text-primary flex items-center gap-1">Decreasing <TrendingDown className="w-4 h-4" /></span>
                                </div>
                                <div className="flex items-center gap-4">
                                    <span className="text-primary/40">├─</span>
                                    <span className={isDarkMode ? "text-white/60" : "text-third/60"}>Founder State:</span>
                                    <span className={`font-bold ${isDarkMode ? "text-white" : "text-third"}`}>Scaling confidently</span>
                                </div>
                                <div className="flex items-center gap-4">
                                    <span className="text-primary/40">└─</span>
                                    <span className={isDarkMode ? "text-white/60" : "text-third/60"}>Whoez Status:</span>
                                    <span className="font-bold text-primary bg-primary/10 px-2 py-1 rounded text-xs flex items-center gap-2">Optimizing continuousy <Settings className="w-3 h-3 animate-spin" /></span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* ── PART 3: THE SOLUTION (FOUNDING STORY) ────────────────────────── */}
                <div className="w-full mb-40 relative">
                    {/* Background Accent */}
                    <div className="absolute inset-x-0 top-20 bottom-40 bg-gradient-to-b from-transparent via-primary/5 to-transparent -z-10" />

                    <div className="flex flex-col items-center">
                        <div className="text-center mb-16 max-w-4xl">
                            <h2 className="text-4xl md:text-5xl font-black mb-6 uppercase tracking-tight text-primary">
                                SO IN 2025, WE STOPPED COMPLAINING AND STARTED CONQUERING
                            </h2>
                            <p className={`text-lg md:text-2xl font-black transition-colors duration-500 ${isDarkMode ? "text-white/90" : "text-third/90"}`}>
                                <span className="block italic">We didn&apos;t start another agency.</span>
                                <span className="block italic text-primary">We built the infrastructure monopoly the market was begging for.</span>
                            </p>
                        </div>

                        {/* The Founding Thesis Box */}
                        <div className={`w-full max-w-5xl p-10 md:p-14 rounded-[3rem] border-2 shadow-2xl space-y-10 mb-8 ${isDarkMode ? "bg-[#0a0a0a] border-primary/30" : "bg-white border-primary/20"}`}>
                            <div className="text-center border-b border-primary/20 pb-8">
                                <h3 className={`text-2xl md:text-3xl font-black uppercase tracking-[0.2em] mb-2 ${isDarkMode ? "text-white" : "text-third"}`}>
                                    THE WHOEZ GROUP FOUNDING THESIS
                                </h3>
                                <p className="text-sm font-bold uppercase tracking-widest text-primary">January 2025. Three founders. One decision that changed everything.</p>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
                                <div>
                                    <p className={`text-xs font-black uppercase tracking-widest mb-2 ${isDarkMode ? "text-white/40" : "text-third/40"}`}>The Question:</p>
                                    <p className={`text-lg font-bold ${isDarkMode ? "text-white" : "text-third"}`}>
                                        Can we build infrastructure so superior that using anything else becomes economically irrational?
                                    </p>
                                </div>
                                <div>
                                    <p className={`text-xs font-black uppercase tracking-widest mb-2 ${isDarkMode ? "text-white/40" : "text-third/40"}`}>The Hypothesis:</p>
                                    <p className={`text-lg font-bold ${isDarkMode ? "text-white" : "text-third"}`}>
                                        If we deploy the systems that kept OUR companies alive, we create unfair advantages founders can&apos;t build themselves.
                                    </p>
                                </div>
                                <div>
                                    <p className={`text-xs font-black uppercase tracking-widest mb-2 ${isDarkMode ? "text-white/40" : "text-third/40"}`}>The Strategy:</p>
                                    <p className={`text-lg font-bold ${isDarkMode ? "text-white" : "text-third"}`}>
                                        Vertical integration. Own every layer from legal entity to customer acquisition.
                                    </p>
                                </div>
                                <div>
                                    <p className={`text-xs font-black uppercase tracking-widest mb-2 ${isDarkMode ? "text-white/40" : "text-third/40"}`}>The Model:</p>
                                    <p className={`text-lg font-bold ${isDarkMode ? "text-white" : "text-third"}`}>
                                        Eat our own infrastructure first. Launch our own products using our own systems. Prove they work in combat before selling them to anyone.
                                    </p>
                                </div>
                                <div className="md:col-span-2">
                                    <p className={`text-xs font-black uppercase tracking-widest mb-2 ${isDarkMode ? "text-white/40" : "text-third/40"}`}>The Proof of Concept:</p>
                                    <div className="space-y-1">
                                        <p className={`text-[2.8vw] md:text-sm lg:text-base font-bold whitespace-nowrap ${isDarkMode ? "text-white" : "text-third"}`}>
                                            Three internal ventures (Udyami Manch, Ezymei, What&apos;s New in the Market) currently hardening Whoez infrastructure.
                                        </p>
                                        <p className="text-primary text-[3.2vw] md:text-base font-black uppercase tracking-widest whitespace-nowrap">
                                            All pre-launch hardened. All systems validated. All architected for scale.
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className={`p-8 rounded-2xl border-2 text-center mt-10 ${isDarkMode ? "bg-primary/10 border-primary/40" : "bg-primary/5 border-primary/30"}`}>
                                <p className="text-xs font-black uppercase tracking-widest mb-2 text-primary">The Offer:</p>
                                <p className={`text-xl md:text-2xl font-black italic mb-4 ${isDarkMode ? "text-white" : "text-third"}`}>
                                    What if you could deploy the exact infrastructure that currently slabbed three internal ventures, in 90 days, for less than your current agency burns in &quot;discovery sprints&quot;?
                                </p>
                                <p className={`text-sm font-bold uppercase tracking-widest ${isDarkMode ? "text-white/60" : "text-third/60"}`}>
                                    That&apos;s not a service. That&apos;s an industrial revolution.
                                </p>
                            </div>
                        </div>

                        {/* The Five Principles */}
                        <div className="w-full max-w-5xl pt-12 md:pt-20 space-y-6 mb-8">
                            <h3 className={`text-3xl md:text-4xl font-black uppercase text-center tracking-tight mb-16 ${isDarkMode ? "text-white" : "text-third"}`}>
                                THE FIVE PRINCIPLES
                            </h3>

                            {[
                                {
                                    title: "PRINCIPLE 1: RADICAL TRANSPARENCY (BUT NOT NAIVE TRANSPARENCY)",
                                    icon: <Globe className="w-8 h-8 text-primary" />,
                                    tagline: "WE SHOW YOU EVERYTHING THAT MATTERS. WE HIDE NOTHING THAT AFFECTS YOU.",
                                    whatMeans: {
                                        see: [
                                            "Real-time control metrics (technical debt %, security score, test coverage)",
                                            "Real-time expansion metrics (user growth, revenue, market penetration)",
                                            "Real-time reach metrics (CAC, conversion rates, organic traffic)",
                                            "Every line of code we write for you (full repository access)",
                                            "Every dollar we spend on your infrastructure",
                                            "Every decision point and why we chose that path"
                                        ],
                                        notSee: [
                                            "Our internal profit margins (irrelevant to your success)",
                                            "Our proprietary optimization algorithms (our competitive moat)",
                                            "Our other clients' data (confidentiality is sacred)"
                                        ]
                                    },
                                    difference: "Traditional agencies give you \"transparency theatre\" (daily standups that mean nothing). We give you strategic transparency (the metrics that determine your survival).",
                                    why: "Because we're not hiding quality problems. Our systems are already stress-tested on our own internal ventures. Showing you our code doesn't hurt us. It proves we're not bluffing."
                                },
                                {
                                    title: "PRINCIPLE 2: TREAT CLIENTS LIKE PARTNERS (BECAUSE YOU'RE INVESTING IN OUR MOAT)",
                                    icon: <Users className="w-8 h-8 text-primary" />,
                                    tagline: "YOUR SUCCESS LITERALLY MAKES OUR INFRASTRUCTURE STRONGER",
                                    model: {
                                        traditional: "You pay agency → Agency delivers project → Agency moves on → You're alone",
                                        whoez: "You deploy our infrastructure → You discover edge cases → We harden systems → Every client benefits from improvements → Network effects compound"
                                    },
                                    examples: [
                                        {
                                            name: "EXAMPLE 1: Legal Discovery",
                                            lines: [
                                                "Client A (fintech) discovers regulatory gap in our legal framework",
                                                "We fix it for Client A (included in their service)",
                                                "Clients B, C, D (also fintechs) get the improvement automatically",
                                                "Total cost to Client A: $0 extra",
                                                "Total benefit to ecosystem: 4 companies now regulatory-compliant"
                                            ]
                                        },
                                        {
                                            name: "EXAMPLE 2: Technical Hardening",
                                            lines: [
                                                "Client X (e-commerce) hits scaling bottleneck at 10K concurrent users",
                                                "We optimize database architecture for Client X",
                                                "Clients Y, Z (also high-traffic) get performance boost automatically",
                                                "Total cost to Client X: Included in Tier 3 optimization",
                                                "Total benefit: 3 companies now handle 50K concurrent users"
                                            ]
                                        }
                                    ],
                                    why: "We're not building bespoke solutions. We're deploying shared infrastructure. Every problem you encounter makes our systems more resilient. Every feature you request benefits the next 1,000 companies. You're not a client. You're a co-investor in infrastructure that outlasts us both."
                                },
                                {
                                    title: "PRINCIPLE 3: EXTENDED REMOTE TEAM (WE'RE YOUR INFRASTRUCTURE DEPARTMENT)",
                                    icon: <Cpu className="w-8 h-8 text-primary" />,
                                    tagline: "WORK AS AN EXTENDED REMOTE TEAM AS PART OF THE SAME CLIENT TEAM",
                                    whatAgenciesDo: [
                                        "Weekly status calls (where they tell you everything's fine)",
                                        "Email requests (48-hour response time)",
                                        "Project managers as gatekeepers (you never talk to actual engineers)",
                                        "\"Handoff\" at project end (good luck, you're on your own)"
                                    ],
                                    whatWhoezDoes: [
                                        "Dedicated Slack/Discord channel (real-time communication)",
                                        "Direct access to your infrastructure team (engineers, not account managers)",
                                        "Weekly sovereignty reports (automated, showing real metrics)",
                                        "Quarterly strategic reviews (in-person or video, founder-level)",
                                        "No \"handoff\" because we're continuously optimizing (you're never alone)"
                                    ],
                                    shift: {
                                        stop: "\"I hired a vendor to deliver a project\"",
                                        start: "\"I acquired an infrastructure department I don't have to recruit, train, or manage\""
                                    },
                                    responsibilities: {
                                        you: ["Define your vision and strategy", "Make final decisions on major product direction", "Focus on customer relationships and market positioning"],
                                        us: ["Legal compliance and IP protection", "Technical architecture and implementation", "Growth engineering and optimization", "Continuous improvement and scaling"]
                                    },
                                    why: "You can't afford to hire 15 specialists (legal, backend, frontend, mobile, DevOps, security, analytics, growth, design, copywriting, SEO, paid ads, CRO). But you need all of them to build a sovereign company. Whoez Group IS those 15 specialists, deployed as your extended team, for less than hiring 2 senior engineers."
                                },
                                {
                                    title: "PRINCIPLE 4: 100% ACCOUNTABILITY (BACKED BY FINANCIAL GUARANTEES)",
                                    icon: <Shield className="w-8 h-8 text-primary" />,
                                    tagline: "DELIVER WITH 100% ACCOUNTABILITY",
                                    excuses: [
                                        "\"Scope creep from the client\"",
                                        "\"Market conditions changed\"",
                                        "\"Technical limitations we couldn't foresee\"",
                                        "\"Third-party API went down\"",
                                        "\"Your team didn't provide assets on time\""
                                    ],
                                    translation: "Translation: \"It's not our fault.\"",
                                    guarantee: "If we fail to deliver, you don't pay. Period.",
                                    tiers: {
                                        t12: [
                                            "90-day delivery or 50% refund",
                                            "Technical debt <15% or we fix it free",
                                            "Passes third-party security audit or we pay for fixes",
                                            "Legal compliance certified or we cover penalties"
                                        ],
                                        t34: [
                                            "99.5% infrastructure uptime (financial penalty for breaches)",
                                            "<24hr response time on critical issues (or next month discounted 30%)",
                                            "Quarterly OKRs met or next quarter discounted 30%",
                                            "Fixed-price sovereignty (no surprise bills, ever)"
                                        ]
                                    },
                                    why: "Because we're deploying systems we've already stress-tested on our own internal ventures. We know the failure modes. We know the edge cases. We know what works. Other agencies can't offer guarantees because they're prototyping on your budget. We're deploying proven infrastructure."
                                },
                                {
                                    title: "PRINCIPLE 5: NEVER HIDE BEHIND PROCESSES (OUTCOMES OVER OPTICS)",
                                    icon: <Target className="w-8 h-8 text-primary" />,
                                    tagline: "AND NEVER HIDE BEHIND PROCESSES OR PLATFORMS",
                                    theatre: [
                                        "\"We use Agile methodology!\" (Translation: We have standups but no accountability)",
                                        "\"We're SOC 2 certified!\" (Translation: We filled out paperwork, quality TBD)",
                                        "\"We follow industry best practices!\" (Translation: We do what everyone else does)",
                                        "\"We use enterprise-grade tools!\" (Translation: We bought expensive software)"
                                    ],
                                    care: [
                                        "Is my company defensible? (Legal sovereignty)",
                                        "Can my product scale? (Technical architecture)",
                                        "Am I acquiring customers profitably? (Growth efficiency)",
                                        "Am I making data-driven decisions? (Optimization infrastructure)"
                                    ],
                                    obsession: {
                                        dont: [
                                            "How many meetings we had",
                                            "How many hours we worked",
                                            "How many tools we used",
                                            "How many \"best practices\" we followed"
                                        ],
                                        do: [
                                            "Your control score (Can you survive legal/technical attacks?)",
                                            "Your expansion rate (Are you growing efficiently?)",
                                            "Your reach optimization (Is every dollar/hour working?)"
                                        ]
                                    },
                                    example: {
                                        scenario: "Your app is slow. Users are complaining.",
                                        agency: "Let's schedule a discovery call, do a technical audit, create a roadmap, estimate the work, get your approval, then start development. ETA: 6-8 weeks.",
                                        whoez: "We've identified the bottleneck (database N+1 queries). Deploying optimized queries now. Fixed in 4 hours. Here's the before/after performance data."
                                    },
                                    why: "Agencies hide behind processes to justify delays. We hide behind nothing. Outcomes or accountability."
                                }
                            ].map((principle, i) => (
                                <details key={i} className={`group rounded-[2rem] border-2 transition-all duration-300 overflow-hidden ${isDarkMode ? "bg-white/[0.02] border-white/10" : "bg-white border-black/5"}`}>
                                    <summary className={`flex items-center gap-4 p-8 cursor-pointer list-none hover:bg-black/5 dark:hover:bg-white/5 transition-colors focus:outline-none ${isDarkMode ? "text-white" : "text-third"}`}>
                                        <div className="shrink-0 transition-transform group-open:rotate-180">
                                            <ChevronDown className="w-6 h-6 text-primary" />
                                        </div>
                                        <div className="flex-1">
                                            <h4 className="text-xl font-black uppercase tracking-tight">{principle.title}</h4>
                                        </div>
                                        <div className="hidden md:block shrink-0">
                                            {principle.icon}
                                        </div>
                                    </summary>
                                    <div className="p-8 pt-0 border-t border-black/5 dark:border-white/5 space-y-8 animate-in slide-in-from-top-4 fade-in duration-300">

                                        <div className="flex items-start gap-3 mt-8">
                                            <Check className="w-6 h-6 text-primary shrink-0 mt-0.5" />
                                            <h5 className={`font-black uppercase tracking-widest leading-tight ${isDarkMode ? "text-white" : "text-third"}`}>
                                                {principle.tagline}
                                            </h5>
                                        </div>

                                        {/* Principle 1 Specific Layout */}
                                        {i === 0 && principle.whatMeans && (
                                            <div className="space-y-6 pl-9">
                                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                                    <div className={`p-6 rounded-2xl border ${isDarkMode ? "bg-primary/10 border-primary/20" : "bg-primary/5 border-primary/20"}`}>
                                                        <p className="text-xs font-black uppercase mb-4 text-primary">YOU WILL SEE:</p>
                                                        <ul className="space-y-2">
                                                            {principle.whatMeans.see.map((item, j) => (
                                                                <li key={j} className="flex items-start gap-2">
                                                                    <ArrowRight className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                                                                    <span className={`text-sm font-medium ${isDarkMode ? "text-white/80" : "text-third/80"}`}>{item}</span>
                                                                </li>
                                                            ))}
                                                        </ul>
                                                    </div>
                                                    <div className={`p-6 rounded-2xl border ${isDarkMode ? "bg-primary/10 border-primary/20" : "bg-primary/5 border-primary/20"}`}>
                                                        <p className="text-xs font-black uppercase mb-4 text-primary">YOU WON&apos;T SEE:</p>
                                                        <ul className="space-y-2">
                                                            {principle.whatMeans.notSee.map((item, j) => (
                                                                <li key={j} className="flex items-start gap-2">
                                                                    <X className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                                                                    <span className={`text-sm font-medium ${isDarkMode ? "text-white/80" : "text-third/80"}`}>{item}</span>
                                                                </li>
                                                            ))}
                                                        </ul>
                                                    </div>
                                                </div>
                                                <p className={`text-sm font-bold mt-4 ${isDarkMode ? "text-white/60" : "text-third/60"}`}>
                                                    <span className={`uppercase font-black mr-2 ${isDarkMode ? "text-white" : "text-third"}`}>The Difference:</span>
                                                    {principle.difference}
                                                </p>
                                            </div>
                                        )}

                                        {/* Principle 2 Specific Layout */}
                                        {i === 1 && principle.model && (
                                            <div className="space-y-8 pl-9">
                                                <div className="space-y-4">
                                                    <div className={`p-4 rounded-xl border-l-4 border-primary ${isDarkMode ? "bg-primary/10" : "bg-primary/5"}`}>
                                                        <p className={`text-xs font-black uppercase mb-1 ${isDarkMode ? "text-white/40" : "text-third/40"}`}>The Traditional Model:</p>
                                                        <p className={`text-sm font-bold ${isDarkMode ? "text-white/80" : "text-third/80"}`}>{principle.model.traditional}</p>
                                                    </div>
                                                    <div className={`p-4 rounded-xl border-l-4 border-primary ${isDarkMode ? "bg-primary/10" : "bg-primary/5"}`}>
                                                        <p className={`text-xs font-black uppercase mb-1 text-primary`}>The Whoez Model:</p>
                                                        <p className={`text-sm font-bold ${isDarkMode ? "text-white/90" : "text-third/90"}`}>{principle.model.whoez}</p>
                                                    </div>
                                                </div>
                                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                                    {principle.examples?.map((ex, j) => (
                                                        <div key={j} className={`p-6 rounded-2xl border border-black/10 dark:border-white/10 ${isDarkMode ? "bg-white/[0.01]" : "bg-black/[0.02]"}`}>
                                                            <p className={`text-xs font-black uppercase tracking-widest mb-4 ${isDarkMode ? "text-white" : "text-third"}`}>{ex.name}</p>
                                                            <ul className="space-y-2">
                                                                {ex.lines.map((line, k) => (
                                                                    <li key={k} className={`text-sm font-medium flex items-start gap-2 ${isDarkMode ? "text-white/70" : "text-third/70"}`}>
                                                                        <span className="text-primary mt-0.5">•</span>
                                                                        <span>{line}</span>
                                                                    </li>
                                                                ))}
                                                            </ul>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        )}

                                        {/* Principle 3 Specific Layout */}
                                        {i === 2 && principle.shift && (
                                            <div className="space-y-8 pl-9">
                                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                                    <div className={`p-6 rounded-2xl border ${isDarkMode ? "bg-primary/10 border-primary/20" : "bg-primary/5 border-primary/20"}`}>
                                                        <p className="text-xs font-black uppercase mb-4 text-primary">WHAT TRADITIONAL AGENCIES DO:</p>
                                                        <ul className="space-y-2">
                                                            {principle.whatAgenciesDo?.map((item, j) => (
                                                                <li key={j} className="flex items-start gap-2">
                                                                    <X className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                                                                    <span className={`text-sm font-medium ${isDarkMode ? "text-white/80" : "text-third/80"}`}>{item}</span>
                                                                </li>
                                                            ))}
                                                        </ul>
                                                    </div>
                                                    <div className={`p-6 rounded-2xl border ${isDarkMode ? "bg-primary/10 border-primary/20" : "bg-primary/5 border-primary/20"}`}>
                                                        <p className="text-xs font-black uppercase mb-4 text-primary">WHAT WHOEZ GROUP DOES:</p>
                                                        <ul className="space-y-2">
                                                            {principle.whatWhoezDoes?.map((item, j) => (
                                                                <li key={j} className="flex items-start gap-2">
                                                                    <ArrowRight className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                                                                    <span className={`text-sm font-medium ${isDarkMode ? "text-white/80" : "text-third/80"}`}>{item}</span>
                                                                </li>
                                                            ))}
                                                        </ul>
                                                    </div>
                                                </div>

                                                <div className={`p-6 rounded-2xl text-center border ${isDarkMode ? "bg-white/[0.03] border-white/10" : "bg-black/[0.03] border-black/10"}`}>
                                                    <div className={`text-xs font-black uppercase tracking-widest mb-4 opacity-50`}>The Mental Model Shift</div>
                                                    <div className="flex flex-col md:flex-row items-center justify-center gap-4 text-sm font-bold">
                                                        <span className="text-primary">STOP THINKING:</span>
                                                        <span className={isDarkMode ? "text-white/80" : "text-third/80"}>{principle.shift.stop}</span>
                                                        <ArrowRight className="w-5 h-5 mx-4 hidden md:block opacity-30" />
                                                        <span className="text-primary mt-4 md:mt-0">START THINKING:</span>
                                                        <span className={isDarkMode ? "text-white" : "text-third"}>{principle.shift.start}</span>
                                                    </div>
                                                </div>

                                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
                                                    <div>
                                                        <p className="text-xs font-black uppercase tracking-widest mb-4 opacity-50">Your Responsibilities:</p>
                                                        <ul className="space-y-2">
                                                            {principle.responsibilities?.you.map((item, j) => (
                                                                <li key={j} className={`text-sm font-medium flex gap-2 ${isDarkMode ? "text-white/70" : "text-third/70"}`}>
                                                                    <span className="mt-0.5">•</span><span>{item}</span>
                                                                </li>
                                                            ))}
                                                        </ul>
                                                    </div>
                                                    <div>
                                                        <p className="text-xs font-black uppercase tracking-widest mb-4 text-primary">Our Responsibilities:</p>
                                                        <ul className="space-y-2">
                                                            {principle.responsibilities?.us.map((item, j) => (
                                                                <li key={j} className={`text-sm font-medium flex gap-2 ${isDarkMode ? "text-white/70" : "text-third/70"}`}>
                                                                    <span className="text-primary mt-0.5">•</span><span>{item}</span>
                                                                </li>
                                                            ))}
                                                        </ul>
                                                    </div>
                                                </div>
                                            </div>
                                        )}

                                        {/* Principle 4 Specific Layout */}
                                        {i === 3 && principle.tiers && (
                                            <div className="space-y-8 pl-9">
                                                <div className={`p-6 rounded-2xl border ${isDarkMode ? "bg-primary/10 border-primary/20" : "bg-primary/5 border-primary/20"}`}>
                                                    <p className="text-xs font-black uppercase mb-4 text-primary">THE AGENCY EXCUSE PLAYBOOK:</p>
                                                    <div className="flex flex-wrap gap-2 mb-4">
                                                        {principle.excuses?.map((item, j) => (
                                                            <span key={j} className={`text-xs px-3 py-1.5 rounded-full font-medium ${isDarkMode ? "bg-white/10 text-white/80" : "bg-black/5 text-third/80"}`}>{item}</span>
                                                        ))}
                                                    </div>
                                                    <p className={`text-sm font-black italic text-primary`}>{principle.translation}</p>
                                                </div>

                                                <div className="text-center py-4">
                                                    <p className="text-xl font-black uppercase text-primary tracking-widest mb-2">The Whoez Guarantee:</p>
                                                    <p className={`text-3xl font-black ${isDarkMode ? "text-white" : "text-third"}`}>{principle.guarantee}</p>
                                                </div>

                                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                                    <div className={`p-6 rounded-2xl border ${isDarkMode ? "border-white/10" : "border-black/10"}`}>
                                                        <p className="text-xs font-black uppercase tracking-widest mb-4 opacity-50">TIER 1 & 2 GUARANTEES:</p>
                                                        <ul className="space-y-3">
                                                            {principle.tiers.t12.map((item, j) => (
                                                                <li key={j} className={`text-sm font-bold flex gap-3 ${isDarkMode ? "text-white/90" : "text-third/90"}`}>
                                                                    <Check className="w-5 h-5 text-primary shrink-0" /><span>{item}</span>
                                                                </li>
                                                            ))}
                                                        </ul>
                                                    </div>
                                                    <div className={`p-6 rounded-2xl border ${isDarkMode ? "bg-primary/5 border-primary/20" : "bg-primary/5 border-primary/20"}`}>
                                                        <p className="text-xs font-black uppercase tracking-widest mb-4 text-primary">TIER 3 & 4 SLAs:</p>
                                                        <ul className="space-y-3">
                                                            {principle.tiers.t34.map((item, j) => (
                                                                <li key={j} className={`text-sm font-bold flex gap-3 ${isDarkMode ? "text-white/90" : "text-third/90"}`}>
                                                                    <Check className="w-5 h-5 text-primary shrink-0" /><span>{item}</span>
                                                                </li>
                                                            ))}
                                                        </ul>
                                                    </div>
                                                </div>
                                            </div>
                                        )}

                                        {/* Principle 5 Specific Layout */}
                                        {i === 4 && principle.obsession && (
                                            <div className="space-y-8 pl-9">
                                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                                    <div>
                                                        <p className="text-xs font-black uppercase mb-4 text-primary">THE AGENCY PROCESS THEATRE:</p>
                                                        <ul className="space-y-3">
                                                            {principle.theatre?.map((item, j) => (
                                                                <li key={j} className={`text-sm font-medium flex gap-2 ${isDarkMode ? "text-white/70" : "text-third/70"}`}>
                                                                    <span className="text-primary mt-0.5">•</span><span>{item}</span>
                                                                </li>
                                                            ))}
                                                        </ul>
                                                    </div>
                                                    <div>
                                                        <p className={`text-xs font-black uppercase mb-4 ${isDarkMode ? "text-white/50" : "text-third/50"}`}>WHAT FOUNDERS ACTUALLY CARE ABOUT:</p>
                                                        <ul className="space-y-3">
                                                            {principle.care?.map((item, j) => (
                                                                <li key={j} className={`text-sm font-bold flex gap-2 ${isDarkMode ? "text-white" : "text-third"}`}>
                                                                    <Check className="w-4 h-4 text-primary mt-0.5 shrink-0" /><span>{item}</span>
                                                                </li>
                                                            ))}
                                                        </ul>
                                                    </div>
                                                </div>

                                                <div className={`p-8 rounded-2xl border ${isDarkMode ? "bg-white/[0.02] border-white/10" : "bg-black/[0.02] border-black/10"}`}>
                                                    <h5 className="text-center text-lg font-black uppercase tracking-widest mb-6 target-primary">THE WHOEZ OBSESSION</h5>
                                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                                        <div>
                                                            <p className="text-xs font-black uppercase mb-4 text-primary">WE DON&apos;T MEASURE:</p>
                                                            <ul className="space-y-2">
                                                                {principle.obsession.dont.map((item, j) => (
                                                                    <li key={j} className={`text-sm font-medium flex gap-2 ${isDarkMode ? "text-white/50" : "text-third/50"}`}>
                                                                        <X className="w-4 h-4 text-primary shrink-0 mt-0.5" /><span>{item}</span>
                                                                    </li>
                                                                ))}
                                                            </ul>
                                                        </div>
                                                        <div>
                                                            <p className="text-xs font-black uppercase mb-4 text-primary">WE MEASURE:</p>
                                                            <ul className="space-y-2">
                                                                {principle.obsession.do.map((item, j) => (
                                                                    <li key={j} className={`text-sm font-bold flex gap-2 ${isDarkMode ? "text-white" : "text-third"}`}>
                                                                        <TrendingUp className="w-4 h-4 text-primary shrink-0 mt-0.5" /><span>{item}</span>
                                                                    </li>
                                                                ))}
                                                            </ul>
                                                            <p className="text-xs font-black italic mt-4 text-primary">If those numbers don&apos;t improve, we haven&apos;t succeeded.</p>
                                                        </div>
                                                    </div>
                                                </div>

                                                <div className={`p-6 rounded-2xl border-l-4 border-primary ${isDarkMode ? "bg-white/5" : "bg-black/5"}`}>
                                                    <p className="text-xs font-black uppercase tracking-widest mb-4 opacity-50">EXAMPLE: THE PROCESS TRAP</p>
                                                    <div className="space-y-4 text-sm font-medium">
                                                        <p><span className="font-black text-primary">Scenario:</span> {principle.example?.scenario}</p>
                                                        <p><span className="font-black opacity-70">Agency Response:</span> &quot;{principle.example?.agency}&quot;</p>
                                                        <p><span className="font-black text-primary">Whoez Response:</span> &quot;{principle.example?.whoez}&quot;</p>
                                                    </div>
                                                </div>
                                            </div>
                                        )}

                                        <div className={`mt-8 pt-6 border-t font-medium italic text-sm pl-9 ${isDarkMode ? "border-white/10 text-white/50" : "border-black/5 text-third/60"}`}>
                                            Why This Works: {principle.why}
                                        </div>
                                    </div>
                                </details>
                            ))}
                        </div>

                        {/* Whoez Group Difference Table */}
                        <div className="w-full max-w-6xl pt-12 md:pt-20 mb-1 flex flex-col items-center">
                            <h3 className={`text-2xl md:text-3xl font-black uppercase mb-10 text-center tracking-widest ${isDarkMode ? "text-white" : "text-third"}`}>
                                THE WHOEZ GROUP DIFFERENCE
                            </h3>

                            <div className={`w-full overflow-x-auto rounded-[2rem] border-2 ${isDarkMode ? "border-white/10 bg-[#0a0a0a]" : "border-black/10 bg-white"}`}>
                                <table className="w-full text-left border-collapse min-w-[800px]">
                                    <thead>
                                        <tr className={`border-b-2 text-[10px] md:text-sm ${isDarkMode ? "border-white/10 bg-white/5" : "border-black/10 bg-black/5"}`}>
                                            <th className={`p-3 md:p-4 font-black uppercase tracking-wider whitespace-nowrap ${isDarkMode ? "text-white" : "text-third"}`}>Factor</th>
                                            <th className={`p-3 md:p-4 font-black uppercase tracking-wider whitespace-nowrap ${isDarkMode ? "text-white/60" : "text-third/60"}`}>Traditional Agency</th>
                                            <th className={`p-3 md:p-4 font-black uppercase tracking-wider whitespace-nowrap ${isDarkMode ? "text-white/60" : "text-third/60"}`}>Freelancer Network</th>
                                            <th className={`p-3 md:p-4 font-black uppercase tracking-wider whitespace-nowrap ${isDarkMode ? "text-white/60" : "text-third/60"}`}>Internal Team</th>
                                            <th className={`p-3 md:p-4 font-black uppercase tracking-wider whitespace-nowrap text-primary`}>Whoez Group</th>
                                        </tr>
                                    </thead>
                                    <tbody className={`text-[11px] md:text-[13px] font-medium divide-y ${isDarkMode ? "divide-white/10 text-white/80" : "divide-black/10 text-third/80"}`}>
                                        {[
                                            { factor: "Accountability", t1: "Vendor blame games", t2: "None", t3: "Internal politics", w: "Single point, financially backed" },
                                            { factor: "Delivery Speed", t1: "12-18 months", t2: "6-12 months", t3: "18-24 months", w: "90 days (guaranteed)" },
                                            { factor: "Technical Debt", t1: "60%+ (hidden until collapse)", t2: "80%+ (no standards)", t3: "40%+ (accumulates)", w: "<15% (measured daily)" },
                                            { factor: "Transparency", t1: "Theatre (jargon, vanity metrics)", t2: "None", t3: "You have to ask", w: "Real-time dashboards, code access" },
                                            { factor: "Cost", t1: "High Retainer Burn", t2: "Variable / Hidden Fees", t3: "Max Fixed Overhead", w: "Value-Based Deployment" },
                                            { factor: "Battle Validated", t1: "Maybe", t2: "No", t3: "No", w: "Yes (internal hardening)" },
                                            { factor: "Post-Launch Support", t1: "Extra cost", t2: "None", t3: "Always available", w: "Included + continuous optimization" },
                                            { factor: "Failure Rate", t1: "30-40%", t2: "50-60%", t3: "20-30%", w: "<15%" },
                                            { factor: "Integration", t1: "Your problem", t2: "Your problem", t3: "Your problem", w: "Our specialty" },
                                            { factor: "Strategic Guidance", t1: "Generic consulting", t2: "None", t3: "You figure it out", w: "Battle-tested operators" },
                                            { factor: "Scalability", t1: "Hope for the best", t2: "No planning", t3: "Reactive", w: "Designed for 10x from day one" },
                                        ].map((row, i) => (
                                            <tr key={i} className={`group hover:bg-black/5 dark:hover:bg-white/5 transition-colors`}>
                                                <td className={`p-3 md:p-4 font-bold whitespace-nowrap ${isDarkMode ? "text-white" : "text-third"}`}>{row.factor}</td>
                                                <td className="p-3 md:p-4 opacity-70 group-hover:opacity-100 transition-opacity whitespace-nowrap">{row.t1}</td>
                                                <td className="p-3 md:p-4 opacity-70 group-hover:opacity-100 transition-opacity whitespace-nowrap">{row.t2}</td>
                                                <td className="p-3 md:p-4 opacity-70 group-hover:opacity-100 transition-opacity whitespace-nowrap">{row.t3}</td>
                                                <td className="p-3 md:p-4 font-bold text-primary bg-primary/5 whitespace-nowrap">{row.w}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>

                            <Link href="/audit">
                                <button className="mt-6 px-10 py-5 bg-primary hover:bg-primary/90 text-white font-black uppercase tracking-[0.2em] rounded-full transition-all hover:scale-105 active:scale-95 shadow-[0_0_30px_rgba(var(--primary),0.3)]">
                                    Get Your Sovereignty Score
                                </button>
                            </Link>
                        </div>
                    </div>
                </div>

                {/* ── PART 6: THE NAME REVEAL (ELEVATE THE BRAND) ──────────────── */}
                <div className="w-full pt-12 md:pt-20 flex flex-col items-center mt-0 text-center px-4">
                    <div className="mb-1">
                        <span className={`text-[10px] md:text-xs font-black uppercase tracking-[0.4em] mb-4 inline-block ${isDarkMode ? "text-white/40" : "text-third/40"}`}>
                            DECODE THE NAME
                        </span>
                        <h2 className={`text-3xl md:text-5xl lg:text-5xl font-black uppercase leading-tight tracking-tight max-w-4xl mx-auto ${isDarkMode ? "text-white" : "text-third"}`}>
                            YOU&apos;VE HEARD THE ORIGIN STORY.<br />
                            NOW LET&apos;S <span className="text-primary">DECODE THE NAME.</span>
                        </h2>
                    </div>

                    <div className={`w-full max-w-4xl mb-16 p-8 md:p-12 rounded-[2rem] md:rounded-[3rem] border-2 transition-all duration-500 overflow-hidden relative ${isDarkMode ? "bg-white/[0.02] border-white/10" : "bg-black/[0.02] border-black/5 shadow-2xl"}`}>
                        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 blur-[100px] rounded-full" />

                        <h3 className={`text-[8vw] md:text-5xl lg:text-6xl font-black uppercase tracking-widest mb-12 whitespace-nowrap ${isDarkMode ? "text-white" : "text-third"}`}>
                            <span className="text-primary">WHOEZ =</span> WHO IS?
                        </h3>

                        <div className="space-y-6 text-left max-w-2xl mx-auto mb-12">
                            {[
                                "Who is building infrastructure that doesn't collapse?",
                                "Who is taking accountability when everyone else makes excuses?",
                                "Who is deploying battle-tested systems instead of prototypes?",
                                "Who is aligning incentives so your success is our success?"
                            ].map((question, i) => (
                                <div key={i} className="flex items-start gap-4 group">
                                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary transition-colors">
                                        <Search className="w-4 h-4 text-primary group-hover:text-white transition-colors" />
                                    </div>
                                    <p className={`text-[3.5vw] md:text-base lg:text-lg font-bold pt-1 whitespace-nowrap overflow-hidden text-ellipsis ${isDarkMode ? "text-white/80" : "text-third/80"}`}>
                                        {question}
                                    </p>
                                </div>
                            ))}
                        </div>

                        <div className={`p-6 rounded-2xl inline-block border ${isDarkMode ? "bg-white/5 border-white/10" : "bg-white border-black/10 shadow-lg"}`}>
                            <p className={`text-2xl md:text-3xl font-black uppercase tracking-tight ${isDarkMode ? "text-white" : "text-third"}`}>
                                The answer: <span className="text-primary italic">WHOEZ GROUP.</span>
                            </p>
                        </div>
                    </div>

                    <div className="max-w-3xl mx-auto space-y-10">
                        <p className={`text-xl md:text-2xl font-medium leading-relaxed ${isDarkMode ? "text-white/60" : "text-third/60"}`}>
                            But here&apos;s the deeper truth. WHOEZ sounds like a futuristic riddle, but it actually means something smarter.
                        </p>

                        <div className={`p-8 md:p-12 rounded-[2rem] border-l-8 border-primary ${isDarkMode ? "bg-primary/5" : "bg-primary/5 shadow-xl shadow-primary/5"}`}>
                            <p className="text-sm font-black uppercase tracking-widest text-primary mb-4">IN NEPALI/HINDI SLANG:</p>
                            <h4 className={`text-[5.5vw] md:text-3xl lg:text-5xl font-black uppercase whitespace-nowrap ${isDarkMode ? "text-white" : "text-third"}`}>
                                &quot;Who&apos;s&quot; = WHO IS <span className="text-primary">THE BEST?</span>
                            </h4>
                        </div>

                        <div className={`text-lg md:text-xl font-bold italic border-l-4 pl-6 text-left ${isDarkMode ? "border-white/20 text-white/50" : "border-black/20 text-third/50"}`}>
                            It&apos;s not just a question. <br />
                            <span className={isDarkMode ? "text-white/90" : "text-third"}>It&apos;s a declaration.</span>
                        </div>

                        <p className={`text-xl md:text-2xl font-bold leading-relaxed ${isDarkMode ? "text-white/80" : "text-third/80"}`}>
                            When founders ask &quot;Who&apos;s the best infrastructure partner in South Asia?&quot; The answer has already been embedded in our name.
                        </p>

                        <div className="pt-8">
                            <h3 className={`text-4xl md:text-6xl font-black uppercase tracking-tighter ${isDarkMode ? "text-white" : "text-third"}`}>
                                WHOEZ. <span className="text-primary">THAT&apos;S WHO.</span>
                            </h3>
                        </div>
                    </div>
                </div>

                {/* ── PART 8: CORE VALUES ────────────────────────────── */}
                {/* ── PART 7: THE MANIFESTO (FINAL CTA SECTION) ──────────────── */}
                <div className={`w-full pt-12 md:pt-20 relative mt-6 md:mt-8 py-4 md:py-6 px-4 md:px-8 flex flex-col items-center transition-colors duration-500 overflow-hidden ${isDarkMode ? "bg-[#0a0a0a] text-white" : "bg-white text-third"}`}>
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(var(--primary),0.08)_0,transparent_100%)]" />

                    <div className="max-w-6xl w-full z-10 relative flex flex-col items-center text-center">
                        <span className={`text-[10px] md:text-xs font-black uppercase tracking-[0.4em] mb-4 text-primary/80`}>
                            THE DECLARATION
                        </span>

                        <h2 className={`text-4xl md:text-6xl lg:text-7xl font-black uppercase tracking-tighter mb-4 leading-[1.1] ${isDarkMode ? "text-transparent bg-clip-text bg-gradient-to-r from-secondary via-secondary/50 to-secondary" : "text-third"}`}>
                            THIS IS NOT A COMPANY.<br />
                            THIS IS A CONQUEST.
                        </h2>

                        <p className={`text-[4vw] md:text-2xl lg:text-3xl font-bold mb-4 max-w-4xl leading-relaxed ${isDarkMode ? "text-white/80" : "text-third/80"}`}>
                            <span className="block whitespace-nowrap">We are not here to compete in the agency market.</span>
                            <span className="block whitespace-nowrap">We are here to make the agency market <span className="text-primary underline decoration-2 underline-offset-4">obsolete</span>.</span>
                        </p>

                        {/* Timeline */}
                        <div className="w-full max-w-5xl grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                            {[
                                { year: "By 2027", text: "The definitive infrastructure layer for Nepal's technology corridor." },
                                { year: "By 2030", text: "Establishing the regional standard for sovereign enterprise architecture." },
                                { year: "By 2035", text: "The global paradigm for infrastructure in every major emerging market." }
                            ].map((item, i) => (
                                <div key={i} className={`p-8 rounded-3xl border flex flex-col items-center text-center group hover:border-primary/40 transition-colors ${isDarkMode ? "border-white/10 bg-white/[0.02]" : "border-black/5 bg-black/[0.02]"}`}>
                                    <h4 className="text-2xl font-black text-primary mb-4">{item.year}</h4>
                                    <p className={`text-base md:text-lg font-medium ${isDarkMode ? "text-white/70" : "text-third/70"}`}>{item.text}</p>
                                </div>
                            ))}
                        </div>

                        <p className="text-2xl md:text-4xl font-black uppercase tracking-[0.2em] text-primary mb-24 leading-tight">
                            <span className="block">This is not aspiration.</span>
                            <span className="block">This is architectural inevitability.</span>
                        </p>

                        <div className="w-full max-w-7xl space-y-8 mb-12 text-left">
                            <h3 className={`text-3xl md:text-5xl font-black text-center mb-12 ${isDarkMode ? "text-white" : "text-third"}`}>You have three choices:</h3>

                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                                {/* Choice 1 */}
                                <div className="p-8 md:p-10 rounded-[2.5rem] border border-primary/20 bg-primary/5 relative overflow-hidden group">
                                    <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 blur-[50px] rounded-full" />
                                    <h4 className="text-lg md:text-xl font-black uppercase mb-6 text-primary">
                                        CHOICE 1: Keep hiring agencies that optimize for their results, not yours.
                                    </h4>
                                    <ul className="space-y-4">
                                        {[
                                            "High overhead with variable outcomes",
                                            "Accumulate 60% technical debt",
                                            "Rebuild every 2 years",
                                            "Compete with everyone else doing the same thing"
                                        ].map((item, i) => (
                                            <li key={i} className="flex items-start gap-3">
                                                <X className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                                                <span className={`text-sm md:text-base font-medium ${isDarkMode ? "text-white/80" : "text-third/80"}`}>{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                {/* Choice 2 */}
                                <div className="p-8 md:p-10 rounded-[2.5rem] border-2 border-primary bg-primary/10 relative overflow-hidden shadow-[0_0_50px_rgba(var(--primary),0.1)]">
                                    <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 blur-[50px] rounded-full" />
                                    <h4 className="text-lg md:text-xl font-black uppercase mb-6 text-primary">
                                        CHOICE 2: Deploy the infrastructure three internal ventures are currently built on.
                                    </h4>
                                    <ul className="space-y-4">
                                        {[
                                            "Capital-efficient, focused on ROI",
                                            "Maintain <15% technical debt",
                                            "Compound advantage daily",
                                            "Play a different game than your competitors"
                                        ].map((item, i) => (
                                            <li key={i} className="flex items-start gap-3">
                                                <Check className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                                                <span className={`text-sm md:text-base font-bold ${isDarkMode ? "text-white" : "text-third"}`}>{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                {/* Choice 3 */}
                                <div className="p-8 md:p-10 rounded-[2.5rem] border border-orange-500/20 bg-orange-500/5 relative overflow-hidden group">
                                    <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/10 blur-[50px] rounded-full" />
                                    <h4 className="text-lg md:text-xl font-black uppercase mb-6 text-orange-600">
                                        CHOICE 3: Wait for a &quot;perfect&quot; moment and let your vision undergo stagnation.
                                    </h4>
                                    <ul className="space-y-4">
                                        {[
                                            "Paralysis by analysis",
                                            "Mounting opportunity cost",
                                            "A slowly closing market window",
                                            "Brutally: If you never begin, you'll never know."
                                        ].map((item, i) => (
                                            <li key={i} className="flex items-start gap-3">
                                                <TrendingDown className="w-5 h-5 text-orange-500 shrink-0 mt-0.5" />
                                                <span className={`text-sm md:text-base font-medium ${isDarkMode ? "text-white/80" : "text-third/80"}`}>{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>

                            <div className="text-center pt-8">
                                <p className={`text-[1.8vw] md:text-lg lg:text-xl font-medium italic max-w-4xl mx-auto mb-8 whitespace-nowrap ${isDarkMode ? "text-white/70" : "text-third/70"}`}>
                                    The decision is yours. But the outcome is already determined by which infrastructure you choose.
                                </p>
                                <p className={`text-2xl md:text-3xl font-black uppercase mb-8 ${isDarkMode ? "text-white" : "text-third"}`}>
                                    Empires are not built on fair competition. <br className="hidden md:block" />They are built on unavoidable dependence.
                                </p>
                                <p className="text-xl md:text-2xl font-bold text-primary">
                                    And the infrastructure founder-dependent companies need is already built. <br className="hidden md:block" />It&apos;s called Whoez Group.
                                </p>
                            </div>
                        </div>

                        {/* Final CTA Audit Box */}
                        <div className={`w-full max-w-4xl mt-12 md:mt-20 p-10 md:p-16 rounded-[3rem] border backdrop-blur-md flex flex-col items-center ${isDarkMode ? "border-white/20 bg-white/5" : "border-black/10 bg-white/50"}`}>
                            <div className="w-16 h-16 rounded-2xl bg-primary/20 flex items-center justify-center mb-8">
                                <Shield className="w-8 h-8 text-primary" />
                            </div>

                            <h3 className={`text-[6.5vw] md:text-4xl lg:text-5xl font-black uppercase tracking-tight mb-6 whitespace-nowrap ${isDarkMode ? "text-white" : "text-third"}`}>
                                GET YOUR FREE <span className="text-primary">SOVEREIGNTY AUDIT</span>
                            </h3>

                            <p className={`text-lg md:text-xl font-medium mb-12 text-center max-w-2xl ${isDarkMode ? "text-white/80" : "text-third/80"}`}>
                                We&apos;ll analyze your current infrastructure and show you:
                            </p>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full mb-12 text-left">
                                {[
                                    { title: "Your hidden costs", desc: "(technical debt, vendor chaos, opportunity cost)" },
                                    { title: "Your sovereignty score", desc: "(how much control you actually have)" },
                                    { title: "Your optimal path", desc: "(which tier, what timeline, what ROI)" },
                                    { title: "Your competitive vulnerability", desc: "(what happens if you do nothing)" }
                                ].map((item, i) => (
                                    <div key={i} className="flex items-start gap-3">
                                        <Check className="w-5 h-5 text-primary shrink-0 mt-1" />
                                        <div>
                                            <span className={`font-bold block ${isDarkMode ? "text-white" : "text-third"}`}>{item.title}</span>
                                            <span className={`text-sm ${isDarkMode ? "text-white/60" : "text-third/60"}`}>{item.desc}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className={`w-full flex flex-col md:flex-row items-center justify-between gap-6 p-6 rounded-2xl border mb-12 text-left ${isDarkMode ? "bg-black/50 border-white/10" : "bg-black/[0.03] border-black/10 shadow-sm"}`}>
                                <div>
                                    <span className="block text-xs font-black uppercase text-primary tracking-widest mb-1">Investment</span>
                                    <span className={`font-bold ${isDarkMode ? "text-white" : "text-third"}`}>Free <span className="opacity-50 font-normal">(Significant Value)</span></span>
                                </div>
                                <div className={`hidden md:block w-px h-10 ${isDarkMode ? "bg-white/10" : "bg-black/10"}`} />
                                <div>
                                    <span className="block text-xs font-black uppercase text-primary tracking-widest mb-1">Time</span>
                                    <span className={`font-bold ${isDarkMode ? "text-white" : "text-third"}`}>21 minutes</span>
                                </div>
                                <div className={`hidden md:block w-px h-10 ${isDarkMode ? "bg-white/10" : "bg-black/10"}`} />
                                <div>
                                    <span className="block text-xs font-black uppercase text-primary tracking-widest mb-1">Format</span>
                                    <span className={`font-bold ${isDarkMode ? "text-white" : "text-third"}`}>Video call with founding team</span>
                                </div>
                            </div>

                            <div className="text-center mb-12">
                                <span className="block text-xs font-black uppercase text-primary tracking-widest mb-2">Outcome</span>
                                <span className={`text-xl font-black uppercase ${isDarkMode ? "text-white" : "text-third"}`}>Brutal honesty about your infrastructure</span>
                            </div>

                            <Link href="/audit" className="w-full md:w-auto">
                                <button className="group relative px-12 py-6 bg-primary text-white font-black text-lg md:text-xl uppercase tracking-[0.2em] rounded-full transition-all hover:scale-105 active:scale-95 shadow-[0_0_40px_rgba(var(--primary),0.4)] overflow-hidden w-full md:w-auto">
                                    <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out" />
                                    <span className="relative flex items-center justify-center gap-4">
                                        SCHEDULE YOUR AUDIT
                                        <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
                                    </span>
                                </button>
                            </Link>

                            <p className={`text-sm font-medium mt-6 uppercase tracking-widest ${isDarkMode ? "text-white/40" : "text-third/40"}`}>
                                No sales pressure. No obligations. Just the truth you need to hear.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section >
    );
};

export default OurJourney;
