"use client";

import React from "react";
import Image from "next/image";
import {
    Users,
    MessageSquare,
    Search,
    PieChart,
    Scale,
    ShieldCheck,
    Crown,
    Handshake,
    Figma,
    Code2,
    Calendar,
    Layers,
    BarChart3,
    Map
} from "lucide-react";

const LOGOS = ["Smartcue", "Softinator", "Unibit", "Winuall", "Bahoomba", "Catterfly", "Craf"];

const NURTURING_IDEAS = [
    {
        title: "No Budget Discussions in Initial Calls",
        description: "Instead of jumping into costs, we focus on understanding the client's business deeply - so we can help shape their idea into a tangible product.",
        icon: <PieChart className="w-6 h-6" />
    },
    {
        title: "Market Research & Competitor Analysis",
        description: "We conduct thorough research, analyze the competitive landscape, and bring a fresh perspective to the table. Asking \"Why?\" ensures a standout product.",
        icon: <Search className="w-6 h-6" />
    },
    {
        title: "Strategic Feature Planning",
        description: "We identify the minimal set of features needed to validate the idea and ensure early success, before scaling up to a full-fledged product.",
        icon: <Users className="w-6 h-6" />
    },
    {
        title: "Helping Clients Budget Properly",
        description: "Development is only one part. We help clients plan beyond coding - including costs for marketing, operations, cloud hosting, and scaling.",
        icon: <Scale className="w-6 h-6" />
    }
];

const ETHICAL_PRACTICES = [
    {
        title: "No False Promises",
        description: "We never overpromise or underdeliver. Every estimate is backed by real-world data and honest technical assessment.",
        icon: <ShieldCheck className="w-6 h-6" />
    },
    {
        title: "No Hidden Costs",
        description: "Pricing is always clear and agreed upon from day one. We believe in financial transparency as the root of long-term trust.",
        icon: <Layers className="w-6 h-6" />
    },
    {
        title: "Client Ownership, Always",
        description: "Every project we build belongs 100% to the client, including all source code, designs, and intellectual property.",
        icon: <Crown className="w-6 h-6" />
    },
    {
        title: "Long-Term Partnership Mindset",
        description: "We think beyond development; we focus on scaling your business for the long run, growing as you grow.",
        icon: <Handshake className="w-6 h-6" />
    }
];

const TRANSPARENCY_LAYERS = [
    {
        title: "Figma Design Access from Day One",
        description: "We share full access to the Figma design files from the very beginning. You see every iteration as it happens.",
        icon: <Figma className="w-6 h-6" />
    },
    {
        title: "Code Repository Access from Day One",
        description: "We share full access to the code repository from Day-one. Total visibility into the engine we are building for you.",
        icon: <Code2 className="w-6 h-6" />
    },
    {
        title: "Full Team Introduction",
        description: "The entire team, including designers, developers, and project managers is introduced to the client directly.",
        icon: <Users className="w-6 h-6" />
    },
    {
        title: "Daily Updates & Progress Reports",
        description: "Every team member logs daily updates on what was completed, what's next, and any blockers or challenges.",
        icon: <BarChart3 className="w-6 h-6" />
    },
    {
        title: "Biweekly Sprint Demos",
        description: "Every two weeks, we set up sprint demos to showcase progress and gather feedback for the next phase.",
        icon: <Calendar className="w-6 h-6" />
    },
    {
        title: "Live Access to Project Roadmap",
        description: "Clients can view the live project roadmap, including timelines, milestones, challenges, and deliverables.",
        icon: <Map className="w-6 h-6" />
    }
];

const DNA_BREAKDOWN = [
    { letter: "W", label: "Working", desc: "Hands-on implementation and tireless execution." },
    { letter: "H", label: "Hands", desc: "The human touch in every digital solution we build." },
    { letter: "O", label: "On", desc: "Active engagement and persistent dedication." },
    { letter: "E", label: "Earning", desc: "Value-driven results that generate real growth." },
    { letter: "Z", label: "Zones", desc: "Specialized environments for focused innovation." },
];

const SectionHeader = ({ title, sub, label, isDarkMode, variant = "mint" }: any) => (
    <div className="flex flex-col items-center text-center mb-12">
        {label && (
            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-primary mb-4">
                {label}
            </span>
        )}
        <h2 className={`text-4xl md:text-5xl font-black tracking-tight leading-tight max-w-3xl relative mb-4 ${isDarkMode ? "text-white" : "text-third"}`}>
            {title}
            {title.includes("Transparency") && (
                <svg className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-48 h-2 text-primary/40" viewBox="0 0 200 10">
                    <path d="M0 5 Q 50 0 100 5 T 200 5" fill="none" stroke="currentColor" strokeWidth="4" />
                </svg>
            )}
        </h2>
        <p className={`text-sm font-medium ${isDarkMode ? "text-white/40" : "text-third/60"}`}>
            {sub}
        </p>
    </div>
);

const Card = ({ title, description, icon, isDarkMode }: any) => (
    <div className={`p-8 rounded-2xl border transition-all duration-300 hover:shadow-xl hover:-translate-y-1 ${isDarkMode
        ? "bg-white/5 border-white/10 hover:bg-white/[0.08]"
        : "bg-white border-black/5 hover:border-primary/20 shadow-sm"
        }`}>
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 ${isDarkMode ? "bg-white/10 text-white" : "bg-black/5 text-third"}`}>
            {icon}
        </div>
        <h3 className={`text-lg font-black tracking-tight mb-3 ${isDarkMode ? "text-white" : "text-third"}`}>
            {title}
        </h3>
        <p className={`text-sm leading-relaxed font-medium ${isDarkMode ? "text-white/40" : "text-third/40"}`}>
            {description}
        </p>
    </div>
);

const OurDNA = ({ isDarkMode }: { isDarkMode: boolean }) => {
    return (
        <div className="flex-1 flex flex-col w-full">

            {/* ── HERO SECTION ─────────────────────────────────── */}
            <section className="py-20 md:py-32 px-4 flex flex-col items-center text-center max-w-6xl mx-auto">
                <h1 className={`text-5xl md:text-7xl font-black tracking-tighter leading-[1.05] mb-8 transition-colors duration-500 uppercase italic ${isDarkMode ? "text-white" : "text-third"}`}>
                    More Than Just a Tech Partner.<br />
                    We&apos;re Built on <span className="relative">Transparency
                        <svg className="absolute -bottom-2 left-0 w-full h-3 text-primary/40" viewBox="0 0 200 10" preserveAspectRatio="none">
                            <path d="M0 5 Q 50 0 100 5 T 200 5" fill="none" stroke="currentColor" strokeWidth="3" />
                        </svg>
                    </span>, Ethics &<br />
                    Unwavering Commitment.
                </h1>

                <p className={`text-lg md:text-xl font-medium leading-relaxed max-w-3xl mb-12 transition-colors duration-500 ${isDarkMode ? "text-white/60" : "text-third/60"}`}>
                    From Day One, You Get Full Access to Your Project&apos;s Designs, Code, and Team. No Hidden Processes — Just Real Collaboration.
                </p>

                <div className="flex flex-col md:flex-row items-center gap-6">
                    <button className="bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded-xl font-black uppercase text-xs tracking-widest transition-all shadow-xl shadow-primary/20 active:scale-95">
                        Book a Free Consultation
                    </button>

                    <div className={`flex items-center gap-3 p-1.5 pr-6 rounded-full border border-black/5 bg-white shadow-sm transition-colors duration-500 ${isDarkMode ? "bg-white/5 border-white/10" : ""}`}>
                        <div className="flex -space-x-2">
                            {[1, 2, 3].map((i) => (
                                <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-black/10 flex items-center justify-center overflow-hidden">
                                    <div className="w-full h-full bg-gradient-to-br from-primary/20 to-primary/40 flex items-center justify-center text-[10px] font-black italic">
                                        {String.fromCharCode(64 + i)}
                                    </div>
                                </div>
                            ))}
                        </div>
                        <span className={`text-[10px] font-black uppercase tracking-tight ${isDarkMode ? "text-white/60" : "text-third/60"}`}>
                            122+ clients love Whoez Group
                        </span>
                    </div>
                </div>
            </section>

            {/* ── LOGO WALL ────────────────────────────────────── */}
            <section className={`py-12 border-y border-black/5 transition-colors duration-500 ${isDarkMode ? "bg-white/[0.02] border-white/5" : "bg-black/[0.01]"}`}>
                <div className="max-w-7xl mx-auto px-4 flex flex-col items-center gap-10">
                    <span className={`text-[10px] font-black uppercase tracking-[0.3em] ${isDarkMode ? "text-white/20" : "text-third/30"}`}>
                        Trusted by Startups and Enterprises Worldwide
                    </span>
                    <div className="w-full flex flex-wrap justify-center items-center gap-12 md:gap-20 grayscale opacity-40 hover:grayscale-0 hover:opacity-100 transition-all duration-700">
                        {LOGOS.map((logo) => (
                            <span key={logo} className={`text-xl md:text-2xl font-black italic tracking-tighter ${isDarkMode ? "text-white" : "text-third"}`}>
                                {logo}
                            </span>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── NURTURING IDEAS SECTION ──────────────────────── */}
            <section className={`py-24 px-4 transition-colors duration-500 ${isDarkMode ? "bg-black" : "bg-[#f2fff9]"}`}>
                <div className="max-w-6xl mx-auto">
                    <SectionHeader
                        title="Nurturing Ideas & Helping Clients Build Products Within Budget"
                        sub="Transparency is just the beginning — our ethics drive every decision we make."
                        isDarkMode={isDarkMode}
                    />
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-16">
                        {NURTURING_IDEAS.map((item, idx) => (
                            <Card key={idx} {...item} isDarkMode={isDarkMode} />
                        ))}
                    </div>
                </div>
            </section>

            {/* ── ETHICAL PRACTICES SECTION ────────────────────── */}
            <section className={`py-24 px-4 transition-colors duration-500 ${isDarkMode ? "bg-white/[0.02]" : "bg-[#f4f7ff]"}`}>
                <div className="max-w-6xl mx-auto">
                    <SectionHeader
                        label="What Ethics Mean To Us"
                        title="Ethical Business Practices — Your Success Is Our Priority"
                        sub="Ethics create trust, and trust is built through constant, open communication."
                        isDarkMode={isDarkMode}
                    />
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-16">
                        {ETHICAL_PRACTICES.map((item, idx) => (
                            <Card key={idx} {...item} isDarkMode={isDarkMode} />
                        ))}
                    </div>
                </div>
            </section>

            {/* ── TRANSPARENCY SECTION ─────────────────────────── */}
            <section className={`py-24 px-4 transition-colors duration-500 ${isDarkMode ? "bg-black" : "bg-[#f2fff9]"}`}>
                <div className="max-w-6xl mx-auto">
                    <SectionHeader
                        title="Transparency From Day One — No Hidden Layers, No Surprises"
                        sub="Transparency is just the beginning — our ethics drive every decision we make."
                        isDarkMode={isDarkMode}
                    />
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-16">
                        {TRANSPARENCY_LAYERS.map((item, idx) => (
                            <Card key={idx} {...item} isDarkMode={isDarkMode} />
                        ))}
                    </div>
                </div>
            </section>

            {/* ── CORE DNA BREAKDOWN ──────────────────────────── */}
            <section className="py-24 px-4 max-w-6xl mx-auto w-full">
                <div className="w-full relative aspect-[2/1] rounded-2xl overflow-hidden mb-16 shadow-lg border border-black/5 dark:border-white/10">
                    <Image
                        src="/philosophy.png"
                        alt="The Whoez Group Core Philosophy"
                        fill
                        className="object-cover"
                    />
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div className="flex flex-col gap-4">
                        <span className="text-[10px] font-black uppercase tracking-[0.3em] text-primary">Core Values</span>
                        <h2 className={`text-5xl font-black italic tracking-tighter transition-colors duration-500 uppercase ${isDarkMode ? "text-white" : "text-third"}`}>
                            The W-H-O-E-Z<br />Core Philosophy
                        </h2>
                    </div>
                    <div className="grid grid-cols-1 gap-6">
                        {DNA_BREAKDOWN.map((item) => (
                            <div key={item.letter} className="flex gap-6 group">
                                <div className={`w-12 h-12 rounded-full border border-black/10 flex items-center justify-center shrink-0 transition-all duration-300 group-hover:bg-primary group-hover:border-primary group-hover:text-white ${isDarkMode ? 'text-white border-white/10' : 'text-third'}`}>
                                    <span className="text-xl font-black italic uppercase">{item.letter}</span>
                                </div>
                                <div className="flex flex-col">
                                    <span className={`text-sm font-black uppercase tracking-widest ${isDarkMode ? 'text-white' : 'text-third'}`}>
                                        {item.label}
                                    </span>
                                    <p className={`text-xs font-medium mt-1 ${isDarkMode ? 'text-white/40' : 'text-third/40'}`}>
                                        {item.desc}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default OurDNA;
