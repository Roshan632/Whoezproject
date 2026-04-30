"use client";

import React from "react";
import {
    Zap,
    Shield,
    TrendingUp,
    Layers,
    CheckCircle2,
    ArrowRight,
    Activity,
    Lock,
    Scale,
    Cpu,
    Boxes,
    FileText,
    History,
    Settings,
    Award
} from "lucide-react";

interface HowWeWorkAProps {
    isDarkMode: boolean;
}

const HowWeWork_A = ({ isDarkMode }: HowWeWorkAProps) => {
    return (
        <div className="flex flex-col gap-12 my">
            {/* ── Section Header ───────────────────────────────────── */}
            <div className="flex flex-col gap-4 max-w-5xl">
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-primary">
                    The Whoez Group: "How We Work" Section
                </span>
                <h1 className="text-3xl md:text-5xl font-black uppercase tracking-tight leading-none">
                    Complete Tycoon-Level <br />
                    <span className="text-primary">Architecture</span>
                </h1>

                {/* Strategic Note */}
                <div className={`mt-6 p-6 rounded-xl border border-dashed flex flex-col gap-2 ${isDarkMode ? "bg-white/5 border-white/10" : "bg-black/5 border-black/10"}`}>
                    <span className="text-[15px] font-bold uppercase tracking-widest text-primary flex items-center gap-2">
                        <Activity size={16} /> Strategic Note Before We Begin
                    </span>
                    <p className="text-sm md:text-base italic leading-relaxed opacity-80">
                        "Most 'How We Work' pages are process theatre — pretty diagrams that say nothing.
                        Yours must do one thing: <strong>eliminate the buyer's hesitation</strong> by making the process
                        feel inevitable, logical, and de-risked. <br />
                        Every step should answer the question:
                        'What happens to MY company at each stage?' "
                    </p>
                </div>
            </div>

            {/* ── Visual Summary Diagram ───────────────────────────── */}
            <div className={`p-8 md:p-12 rounded-3xl border overflow-x-auto ${isDarkMode ? "bg-white/2 border-white/10" : "bg-black/2 border-black/10"}`}>
                <div className="flex flex-col gap-6 min-w-[700px]">
                    <div className="flex flex-col gap-1">
                        <span className="text-[9px] font-black uppercase tracking-[0.3em] opacity-40">Full Engine Overview</span>
                        <h3 className="text-lg text-primary font-black uppercase">The Whoez Deployment Engine</h3>
                    </div>
                    <table className="w-full border-collapse text-[10px] font-bold">
                        <thead>
                            <tr className="border-b-2 border-primary/20">
                                <th className="text-left py-3 pr-6 font-black uppercase text-primary">Phase 0 <span className="font-normal opacity-50">(Day 0)</span></th>
                                <th className="text-left py-3 px-6 font-black uppercase text-primary">Phase 1 <span className="font-normal opacity-50">(Day 1–14)</span></th>
                                <th className="text-left py-3 px-6 font-black uppercase text-primary">Phase 2–4 <span className="font-normal opacity-50">(Day 14–90)</span></th>
                                <th className="text-left py-3 px-6 font-black uppercase text-primary">Phase 5 <span className="font-normal opacity-50">(Day 90)</span></th>
                                <th className="text-left py-3 pl-6 font-black uppercase text-primary">Phase 6 <span className="font-normal opacity-50">(Ongoing)</span></th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-third/5">
                            <tr>
                                <td className="py-3 pr-6 opacity-40 uppercase tracking-widest text-[9px]">SOVEREIGNTY AUDIT</td>
                                <td className="py-3 px-6 opacity-40 uppercase tracking-widest text-[9px]">BLUEPRINT</td>
                                <td className="py-3 px-6 opacity-40 uppercase tracking-widest text-[9px]">FOUR LAYERS DEPLOYED</td>
                                <td className="py-3 px-6 opacity-40 uppercase tracking-widest text-[9px]">LAUNCH</td>
                                <td className="py-3 pl-6 opacity-40 uppercase tracking-widest text-[9px]">LOOP FOREVER</td>
                            </tr>
                            <tr>
                                <td className="py-3 pr-6 align-top">
                                    <div className="flex flex-col gap-1 opacity-70">
                                        <span>Diagnose</span><span>Gap-map</span><span>Prescribe</span>
                                    </div>
                                </td>
                                <td className="py-3 px-6 align-top">
                                    <div className="flex flex-col gap-1 opacity-70">
                                        <span>Architect</span><span>Plan</span><span>Blueprint</span><span>Approve</span>
                                    </div>
                                </td>
                                <td className="py-3 px-6 align-top">
                                    <div className="flex flex-col gap-1 opacity-70">
                                        <span>Legal</span><span> Technical</span><span>Growth</span><span> Optimization</span>
                                    </div>
                                </td>
                                <td className="py-3 px-6 align-top">
                                    <div className="flex flex-col gap-1 opacity-70">
                                        <span>Zero-drama</span><span>deployment</span>
                                    </div>
                                </td>
                                <td className="py-3 pl-6 align-top">
                                    <div className="flex flex-col gap-1 opacity-70">
                                        <span>Weekly</span><span>Monthly</span><span>Quarterly</span><span>Annual</span>
                                    </div>
                                </td>
                            </tr>
                            <tr>
                                <td className="py-3 pr-6">
                                    <div className="flex flex-col gap-0.5">
                                        <span className="opacity-40 text-[9px] uppercase">Output:</span>
                                        <span className="text-primary">Sovereignty<br />Score 0–100</span>
                                    </div>
                                </td>
                                <td className="py-3 px-6">
                                    <div className="flex flex-col gap-0.5">
                                        <span className="opacity-40 text-[9px] uppercase">Output:</span>
                                        <span className="text-primary">Sovereignty<br />Blueprint</span>
                                    </div>
                                </td>
                                <td className="py-3 px-6">
                                    <div className="flex flex-col gap-0.5">
                                        <span className="opacity-40 text-[9px] uppercase">Output:</span>
                                        <span className="text-primary">Sovereignty<br />Infrastructure</span>
                                    </div>
                                </td>
                                <td className="py-3 px-6">
                                    <div className="flex flex-col gap-0.5">
                                        <span className="opacity-40 text-[9px] uppercase">Output:</span>
                                        <span className="text-primary">Live<br />Product</span>
                                    </div>
                                </td>
                                <td className="py-3 pl-6">
                                    <div className="flex flex-col gap-0.5">
                                        <span className="opacity-40 text-[9px] uppercase">Output:</span>
                                        <span className="text-primary">Growing<br />Moat</span>
                                    </div>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>

            {/* ── Chapter 1: The Philosophy ───────────────────────── */}
            <section className="flex flex-col gap-10 scroll-mt-24" id="philosophy">
                <div className="flex items-center gap-4">
                    <span className="p-2 rounded-lg bg-primary/10 text-primary">
                        <Zap size={20} />
                    </span>
                    <h2 className="text-xl md:text-2xl font-black uppercase tracking-tighter">
                        Chapter 1: The Philosophy
                    </h2>
                </div>

                <div className="flex flex-col gap-6">
                    <div className="flex flex-col gap-2">
                        <h3 className="text-2xl md:text-4xl font-black uppercase italic text-primary leading-tight">
                            We don't run projects. <br />
                            We deploy infrastructure.
                        </h3>
                        <p className="text-sm md:text-lg opacity-60 font-medium">
                            "The difference isn't semantic. It changes everything about accountability, speed, quality, and outcome."
                        </p>
                    </div>

                    {/* Contrast Block */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-4">
                        {/* Left: Project Mindset */}
                        <div className={`p-8 rounded-2xl border flex flex-col gap-6 transition-all duration-300 ${isDarkMode ? "bg-white/2 border-white/10" : "bg-black/2 border-black/10"}`}>
                            <div className="flex flex-col gap-2">
                                <span className="text-[10px] font-bold uppercase tracking-widest text-third/40">
                                    Why Agencies Fail You
                                </span>
                                <h4 className="text-lg font-black uppercase">The Project Mindset</h4>
                            </div>

                            <div className={`font-mono  text-[11px] p-4 rounded-lg flex flex-col gap-2 ${isDarkMode ? "bg-black/40" : "bg-white/40"}`}>
                                <span className="opacity-40 uppercase mb-3">Project Mental Model:</span>
                                <div className="flex items-center gap-3"><ArrowRight size={10} className="text-primary" /> <span>Client has a problem</span></div>
                                <div className="flex items-center gap-3"><ArrowRight size={10} className="text-primary" /> <span>Agency scopes the project</span></div>
                                <div className="flex items-center gap-3"><ArrowRight size={10} className="text-primary" /> <span>Agency builds the solution</span></div>
                                <div className="flex items-center gap-3"><ArrowRight size={10} className="text-primary" /> <span>Agency delivers and invoices</span></div>
                                <div className="flex items-center gap-3"><ArrowRight size={10} className="text-primary" /> <span>Agency moves on</span></div>
                                <div className="flex items-center gap-3"><ArrowRight size={10} className="text-primary" /> <span>Client is alone</span></div>
                            </div>

                            <div className="flex flex-col gap-3">
                                <div className="flex flex-col">
                                    <span className="text-sm font-black uppercase text-primary">The Fatal Flaw:</span>
                                    <p className="text-sm text-primary font-bold mt-1">Projects End. Infrastructure Doesn't.</p>
                                </div>
                                <p className="text- leading-relaxed opacity-70">
                                    When an agency delivers your MVP and walks away, they've handed you a <strong>snapshot</strong> —
                                    a static moment in time that begins decaying the moment they leave.
                                </p>
                                <ul className="flex flex-col gap-1 text-[11px] font-bold opacity-80 list-disc ml-4">
                                    <li>No one optimizes it</li>
                                    <li>No one hardens it</li>
                                    <li>No one scales it</li>
                                    <li>No one defends it</li>
                                </ul>
                                <p className="text-xs text-primary font-black uppercase mt-2">The "delivered project" starts dying at handoff.</p>
                            </div>
                        </div>

                        {/* Right: Infrastructure Mindset */}
                        <div className={`p-8 rounded-2xl border border-primary/20 flex flex-col gap-6 bg-primary/3 shadow-xl shadow-primary/5`}>
                            <div className="flex flex-col gap-2">
                                <span className="text-[10px] font-bold uppercase tracking-widest text-primary">
                                    Why Whoez Wins
                                </span>
                                <h4 className="text-lg font-black uppercase">The Infrastructure Mindset</h4>
                            </div>

                            <div className={`font-mono text-[11px] p-4 rounded-lg flex flex-col gap-2 ${isDarkMode ? "bg-black/60" : "bg-white/80"}`}>
                                <span className="opacity-40 uppercase mb-2">Infrastructure Mental Model:</span>
                                <div className="flex items-center gap-3"><ArrowRight size={10} className="text-primary" /> <span>Founder has a vision</span></div>
                                <div className="flex items-center gap-3"><ArrowRight size={10} className="text-primary" /> <span>We deploy the foundation that makes it inevitable</span></div>
                                <div className="flex items-center gap-3"><ArrowRight size={10} className="text-primary" /> <span>We build on <span className="text-primary font-bold">battle-tested systems</span></span></div>
                                <div className="flex items-center gap-3"><ArrowRight size={10} className="text-primary" /> <span>We optimize continuously</span></div>
                                <div className="flex items-center gap-3"><ArrowRight size={10} className="text-primary" /> <span>We harden as you scale</span></div>
                                <div className="flex items-center gap-3"><ArrowRight size={10} className="text-primary" /> <span>You <span className="text-primary font-bold">compound advantage</span></span></div>
                            </div>

                            <div className="flex flex-col gap-3">
                                <div className="flex flex-col">
                                    <span className="text-sm font-black uppercase text-primary">The Compounding Difference:</span>
                                    <p className="text-sm font-bold mt-1 text-primary">Infrastructure improves with use.</p>
                                </div>
                                <p className="text- leading-relaxed opacity-70">
                                    Every client makes our systems stronger. Every edge case gets solved and baked into the engine.
                                </p>
                                <ul className="flex flex-col gap-2 text-[11px] font-bold">
                                    <li className="flex items-center gap-2"><CheckCircle2 size={12} className="text-primary" /> You benefit from 247 companies of testing</li>
                                    <li className="flex items-center gap-2"><CheckCircle2 size={12} className="text-primary" /> You benefit from 3 internal ventures hardening the systems</li>
                                    <li className="flex items-center gap-2"><CheckCircle2 size={12} className="text-primary" /> You benefit from continuous improvement you didn't have to pay for</li>
                                    <li className="flex items-center gap-2"><CheckCircle2 size={12} className="text-primary" /> You benefit from a team whose incentives align with your longevity</li>
                                </ul>
                                <p className="text-xs text-primary font-black uppercase mt-2">Infrastructure doesn't get delivered. It gets deployed. Then it grows.</p>
                            </div>
                        </div>
                    </div>

                    {/* Quality Over Time Graph Visualization */}
                    <div className={`mt-8 p-10 rounded-2xl border flex flex-col gap-8 transition-all duration-300 overflow-hidden relative ${isDarkMode ? "bg-white/[0.01] border-white/5" : "bg-black/[0.01] border-black/5"}`}>
                        <div className="flex flex-col gap-1 items-center">
                            <h4 className="text-[10px] font-black uppercase tracking-[0.3em] opacity-40 text-third">Visual Element</h4>
                            <h3 className="text-xl font-black uppercase italic">The Two Trajectories</h3>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 relative py-12">
                            {/* Horizontal Time Axis */}
                            <div className="absolute bottom-0 left-[10%] right-[10%] h-px bg-third/20 flex items-center justify-center">
                                <span className={`px-4 text-[9px] font-black uppercase tracking-widest translate-y-[-50%] ml-[-50px] ${isDarkMode ? "bg-[#1a1a1a] text-white/40" : "bg-white text-black/40"}`}>Time</span>
                            </div>

                            {/* Agency-Built Graph */}
                            <div className="flex flex-col gap-4 relative h-[200px] w-full group">
                                <div className="absolute top-[-30px] left-0">
                                    <span className="text-[10px] font-bold uppercase tracking-widest text-primary">Agency-Built</span>
                                </div>
                                <div className="absolute left-0 bottom-0 h-full w-px bg-red-500/20"></div>

                                <svg width="100%" height="100%" viewBox="0 0 200 100" preserveAspectRatio="none" className="overflow-visible">
                                    <path d="M 0 100 L 50 20 L 80 50 L 120 85 L 180 95" fill="none" stroke="#ef4444" strokeWidth="2" strokeDasharray="4 2" />
                                    <circle cx="50" cy="20" r="3" fill="#ef4444" />
                                </svg>

                                {/* Labels */}
                                <div className="absolute top-0 bottom-0 left-0 right-0 pointer-events-none">
                                    <span className={`absolute -left-8 top-1/2 -translate-y-1/2 -rotate-90 text-[9px] font-black uppercase tracking-widest ${isDarkMode ? "text-white/40" : "text-third/40"}`}>Quality</span>

                                    <div className="absolute left-[25%] top-[20%] -translate-y-[130%] -translate-x-1/2 flex flex-col items-center">
                                        <span className={`text-[10px] font-black uppercase italic text-primary px-2 py-0.5 rounded ${isDarkMode ? "bg-[#111]" : "bg-white"}`}>Peak at Delivery</span>
                                    </div>

                                    <div className="absolute left-[40%] top-[50%] translate-y-2 flex flex-col items-start">
                                        <span className={`text-[9px] text-primary font-bold opacity-70 px-1 py-0.5 rounded ${isDarkMode ? "bg-[#111]" : "bg-white"}`}>Decay after handoff</span>
                                    </div>

                                    <div className="absolute left-[70%] top-[90%] -translate-y-[130%] flex flex-col items-center">
                                        <span className={`text-[10px] font-black text-red-500 px-1 py-0.5 rounded ${isDarkMode ? "bg-[#111]" : "bg-white"}`}>Collapse</span>
                                    </div>
                                </div>
                            </div>

                            {/* Whoez-Built Graph */}
                            <div className="flex flex-col gap-4 relative h-[200px] w-full group">
                                <div className="absolute top-[-30px] left-0">
                                    <span className="text-[10px] font-bold uppercase tracking-widest text-primary">Whoez-Built</span>
                                </div>
                                <div className="absolute left-0 bottom-0 h-full w-[1px] bg-third/10"></div>

                                <svg width="100%" height="100%" viewBox="0 0 200 100" preserveAspectRatio="none" className="overflow-visible">
                                    <path d="M 0 100 L 40 40 L 70 30 L 110 20 L 160 10 L 200 5" fill="none" stroke="#991C21" strokeWidth="3" />
                                    <circle cx="40" cy="40" r="3" fill="#991C21" />
                                    <path d="M 80 25 L 100 15 M 120 18 L 140 8 M 160 12 L 180 3" stroke="#991C21" strokeWidth="1" strokeDasharray="2 1" />
                                </svg>

                                {/* Labels */}
                                <div className="absolute top-0 bottom-0 left-0 right-0 pointer-events-none">
                                    <div className="absolute left-[20%] top-[40%] -translate-y-[130%] -translate-x-[20%] flex flex-col items-center">
                                        <span className={`text-[10px] font-black uppercase italic text-primary px-2 py-0.5 rounded ${isDarkMode ? "bg-[#111]" : "bg-white"}`}>Foundation Deployed</span>
                                    </div>

                                    <div className="absolute left-[60%] top-[20%] translate-y-3 -translate-x-1/2 flex flex-col items-center">
                                        <span className={`text-[10px] font-bold uppercase text-primary px-2 py-0.5 rounded ${isDarkMode ? "bg-[#111]" : "bg-white"}`}>Continuous Improvement</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* — WHOEZ DIFFERENCE #1 — */}
                <div className="flex items-start gap-4 p-6 rounded-2xl border-l-4 border-primary bg-primary/2">
                    <span className="text-primary shrink-0 mt-0.5">⚡</span>
                    <div className="flex flex-col gap-1">
                        <span className="text-[9px] font-black uppercase tracking-[0.2em] text-primary">Whoez Difference #1</span>
                        <p className="text-sm font-bold leading-relaxed">
                            <strong>Other agencies build. We deploy.</strong> Our systems are pre-built, pre-tested, pre-hardened. Your project is a configuration, not a construction.
                        </p>
                    </div>
                </div>
            </section>

            {/* ── Chapter 2: The Engagement Model ─────────────────── */}
            <section className="flex flex-col gap-10 scroll-mt-24 pt-12 border-t border-third/10" id="engagement">
                <div className="flex flex-col gap-2">
                    <div className="flex items-center gap-4">
                        <span className="p-2 rounded-lg bg-primary/10 text-primary">
                            <Layers size={20} />
                        </span>
                        <h2 className="text-xl md:text-2xl font-black uppercase tracking-tighter">
                            Chapter 2: The Engagement Model
                        </h2>
                    </div>
                    <p className="text-sm font-bold opacity-60 italic ml-14 uppercase tracking-widest">
                        "From First Contact to Full Sovereignty — The Exact Path"
                    </p>
                </div>

                <div className="flex flex-col gap-12">
                    <div className="max-w-3xl">
                        <h3 className="text-3xl md:text-5xl font-black uppercase tracking-tight leading-none mb-4">
                            There are no <span className="text-primary italic">surprises</span> <br />
                            in our process.
                        </h3>
                        <p className="text-sm md:text-base font-semibold opacity-60">
                            Every phase is documented, guaranteed, and financially backed.
                        </p>
                    </div>

                    {/* Mode 1 */}
                    <div className="flex flex-col gap-6">
                        <div className={`p-8 md:p-12 rounded-3xl border border-third/10 flex flex-col md:flex-row gap-10 items-start transition-all duration-300 ${isDarkMode ? "bg-white/2 border-white/10" : "bg-black/2 border-black/10"}`}>
                            <div className="flex flex-col gap-4 flex-1">
                                <div className="flex flex-col gap-1">
                                    <span className="text-[10px] font-black uppercase tracking-[0.2em] text-primary">Engagement Mode 1</span>
                                    <h4 className="text-2xl font-black uppercase">The Sovereignty Audit</h4>
                                    <span className="text-xs font-bold opacity-40 italic">(For founders who aren't sure yet)</span>
                                </div>
                                <p className="text-sm leading-relaxed opacity-80">
                                    <strong>What It Is:</strong> A 90-minute diagnostic session where we analyze your current infrastructure
                                    and give you a <strong>Sovereignty Score</strong> — an honest assessment of your legal, technical,
                                    growth, and optimization health.
                                </p>
                                <div className="flex flex-col gap-2">
                                    <span className="text-[10px] font-black uppercase text-primary">What You Get:</span>
                                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2 text-xs font-bold opacity-80">
                                        <li className="flex items-start gap-2"><ArrowRight size={12} className="text-primary mt-0.5 shrink-0" /> Your current Sovereignty Score (0-100)</li>
                                        <li className="flex items-start gap-2"><ArrowRight size={12} className="text-primary mt-0.5 shrink-0" /> Hidden cost analysis</li>
                                        <li className="flex items-start gap-2"><ArrowRight size={12} className="text-primary mt-0.5 shrink-0" /> Gap map (exactly what's missing)</li>
                                        <li className="flex items-start gap-2"><ArrowRight size={12} className="text-primary mt-0.5 shrink-0" /> Optimal tier recommendation</li>
                                        <li className="flex items-start gap-2"><ArrowRight size={12} className="text-primary mt-0.5 shrink-0" /> Competitive vulnerability report</li>
                                    </ul>
                                </div>
                            </div>

                            <div className={`p-6 rounded-2xl w-full md:w-[300px] flex flex-col gap-6 border-2 border-primary/20 ${isDarkMode ? "bg-black/40" : "bg-white/80"}`}>
                                <div className="flex flex-col gap-4">
                                    <div className="flex justify-between items-center border-b border-third/10 pb-2">
                                        <span className="text-[10px] font-bold uppercase opacity-40">Investment</span>
                                        <span className="text-sm font-black text-primary">FREE</span>
                                    </div>
                                    <div className="flex justify-between items-center border-b border-third/10 pb-2">
                                        <span className="text-[10px] font-bold uppercase opacity-40">Value</span>
                                        <span className="text-[10px] font-black">₹50,000</span>
                                    </div>
                                    <div className="flex justify-between items-center border-b border-third/10 pb-2">
                                        <span className="text-[10px] font-bold uppercase opacity-40">Commitment</span>
                                        <span className="text-[10px] font-black">NONE</span>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <span className="text-[10px] font-bold uppercase opacity-40">Outcome</span>
                                        <span className="text-sm font-black text-right">Clarity, not <br /> sales pressure</span>
                                    </div>
                                </div>
                                <button className="w-full py-3 bg-third text-white text-[10px] font-black uppercase tracking-widest rounded-lg hover:bg-primary transition-colors flex items-center justify-center gap-2 group">
                                    Book Your Sovereignty Audit <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Mode 2: Tier-Based Deployment */}
                    <div className="flex flex-col gap-6">
                        <div className="flex flex-col gap-2">
                            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-primary">Engagement Mode 2</span>
                            <h4 className="text-2xl font-black uppercase">Tier-Based Deployment</h4>
                            <span className="text-xs font-bold opacity-40 italic">(For founders ready to build)</span>
                        </div>

                        <div className={`p-8 rounded-3xl border border-third/10 transition-all duration-300 ${isDarkMode ? "bg-white/2 border-white/10" : "bg-black/2 border-black/10"}`}>
                            <div className="flex flex-col md:flex-row gap-10 mb-8">
                                <div className="flex-1 flex flex-col gap-3">
                                    <p className="text-sm leading-relaxed opacity-80">
                                        <strong>What It Is:</strong> You select your tier (1-4 based on stage and budget), we deploy the
                                        corresponding infrastructure layer in a guaranteed timeline.
                                    </p>
                                    <p className="text-xs font-bold opacity-60 uppercase tracking-widest">
                                        Entry Point: Post-audit, post-decision, pre-build
                                    </p>
                                </div>
                                <div className="shrink-0 flex items-center">
                                    <button className="px-8 py-3 bg-primary text-white text-[10px] font-black uppercase tracking-widest rounded-lg hover:bg-third transition-colors flex items-center justify-center gap-2 group">
                                        Explore Tiers <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
                                    </button>
                                </div>
                            </div>

                            <div className="overflow-x-auto">
                                <table className="w-full border-collapse">
                                    <thead>
                                        <tr className="border-b border-third/10">
                                            <th className="text-left py-4 px-4 text-[10px] font-black uppercase opacity-40">Tier</th>
                                            <th className="text-left py-4 px-4 text-[10px] font-black uppercase opacity-40">Name</th>
                                            <th className="text-left py-4 px-4 text-[10px] font-black uppercase opacity-40">For</th>
                                            <th className="text-left py-4 px-4 text-[10px] font-black uppercase opacity-40">Price</th>
                                            <th className="text-left py-4 px-4 text-[10px] font-black uppercase opacity-40">Timeline</th>
                                        </tr>
                                    </thead>
                                    <tbody className="text-xs font-bold">
                                        <tr className="border-b border-third/5 hover:bg-primary/2 transition-colors">
                                            <td className="py-4 px-4">1</td>
                                            <td className="py-4 px-4 uppercase text-primary">Foundation</td>
                                            <td className="py-4 px-4 opacity-60">Pre-launch founders</td>
                                            <td className="py-4 px-4 uppercase text-primary font-black">Entry Scale</td>
                                            <td className="py-4 px-4">30 days</td>
                                        </tr>
                                        <tr className="border-b border-third/5 hover:bg-primary/2 transition-colors">
                                            <td className="py-4 px-4">2</td>
                                            <td className="py-4 px-4 uppercase text-primary">Operational</td>
                                            <td className="py-4 px-4 opacity-60">Post-validation founders</td>
                                            <td className="py-4 px-4 uppercase text-primary font-black">Strategic Scale</td>
                                            <td className="py-4 px-4">90 days</td>
                                        </tr>
                                        <tr className="border-b border-third/5 hover:bg-primary/2 transition-colors">
                                            <td className="py-4 px-4">3</td>
                                            <td className="py-4 px-4 uppercase text-primary">Scalable</td>
                                            <td className="py-4 px-4 opacity-60">Growth-stage companies</td>
                                            <td className="py-4 px-4 uppercase text-primary font-black">Enterprise Scale</td>
                                            <td className="py-4 px-4">Ongoing</td>
                                        </tr>
                                        <tr className="hover:bg-primary/2 transition-colors">
                                            <td className="py-4 px-4">4</td>
                                            <td className="py-4 px-4 uppercase text-primary">Enterprise</td>
                                            <td className="py-4 px-4 opacity-60">Market leaders</td>
                                            <td className="py-4 px-4 underline">Custom</td>
                                            <td className="py-4 px-4 italic">Strategic</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>

                    {/* Mode 3: The Infrastructure Retainer */}
                    <div className="flex flex-col gap-6">
                        <div className={`p-8 md:p-12 rounded-3xl border border-primary/20 bg-primary/2 flex flex-col md:flex-row gap-10 items-center transition-all duration-300 overflow-hidden relative`}>
                            <div className="absolute top-0 right-0 p-8 opacity-5">
                                <Shield size={160} />
                            </div>

                            <div className="flex flex-col gap-6 flex-1 relative z-10">
                                <div className="flex flex-col gap-1">
                                    <span className="text-[10px] font-black uppercase tracking-[0.2em] text-primary">Engagement Mode 3</span>
                                    <h4 className="text-2xl md:text-3xl font-black uppercase leading-tight">The Infrastructure <br />Retainer</h4>
                                    <span className="text-xs font-bold opacity-40 italic">(For founders who want continuous sovereignty)</span>
                                </div>

                                <div className="space-y-4 max-w-2xl">
                                    <p className="text-sm leading-relaxed opacity-80">
                                        <strong>What It Is:</strong> An ongoing partnership where Whoez Group functions as your
                                        <strong>external infrastructure department</strong> — legal, technical, growth, and
                                        optimization — permanently.
                                    </p>
                                    <div className="p-4 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm">
                                        <p className="text-xs leading-relaxed italic opacity-70">
                                            "Think of it as: Hiring a 15-person specialized team without the recruiting overhead,
                                            management burden, or salary commitment."
                                        </p>
                                    </div>
                                    <p className="text-xs font-bold opacity-60 uppercase tracking-widest">
                                        Entry Point: Tier 3+ clients or founders who skipped Tier 1-2
                                    </p>
                                </div>

                                <button className="self-start px-8 py-3 bg-third text-white text-[10px] font-black uppercase tracking-widest rounded-lg hover:bg-primary transition-colors flex items-center justify-center gap-2 group">
                                    Explore Retainer Partnership <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default HowWeWork_A;
