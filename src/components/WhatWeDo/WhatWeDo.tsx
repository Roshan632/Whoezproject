"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const categories = [
    {
        id: "legal",
        label: "Legal Foundation",
        number: "01",
        tagline: "Building the structural bedrock of your enterprise—from legal entities to operational compliance.",
        services: [
            { title: "Company Registration", description: "Establish the legal entity to secure liability protection and operational authority." },
            { title: "MOA/AOA Preparation", description: "Define company scope and internal rules to govern shareholder relationships and operations." },
            { title: "Shareholders' Agreement", description: "Clarify equity vesting and exit strategies to prevent future disputes among owners." },
            { title: "Board Resolutions (First Meeting)", description: "Document initial director decisions to validate banking and auditor appointments." },
            { title: "Tax Registration (PAN/VAT)", description: "Obtain fiscal identification numbers to enable legal invoicing and financial compliance." },
            { title: "Local/Ward Registration", description: "Validate physical business presence with the municipal government bodies." },
            { title: "Industry Specific Licenses", description: "Acquire specialized permits required for operating in regulated sectors." },
            { title: "EXIM Code", description: "Authorize the business for international trade and customs clearance." },
            { title: "Employment Contracts", description: "Bind staff to clear roles and confidentiality terms to protect company interests." },
            { title: "Social Security Enrollment", description: "Register workforce with the fund to meet statutory welfare obligations." },
            { title: "Workplace Policies (HR Manual)", description: "Codify employee conduct and safety standards in a legally binding manual." },
            { title: "Service Level Agreements (SLA)", description: "Set binding metrics for quality and response times to manage client expectations." },
            { title: "Non Disclosure Agreements (NDA)", description: "Protect trade secrets and proprietary data during sensitive business negotiations." },
            { title: "Vendor Agreements", description: "Formalize supply chain terms to secure pricing and delivery schedules." },
            { title: "Intellectual Property (Trademark/Copyright)", description: "Secure exclusive legal rights to brand assets and creative innovations." },
            { title: "Domain & Digital Assets Ownership", description: "Establish legal title over web domains to protect virtual real estate value." },
        ],
    },
    {
        id: "digital",
        label: "Digitalization",
        number: "02",
        tagline: "Architecting and deploying software that performs at scale and solves real use-cases.",
        services: [
            { title: "Graphic Design", description: "Create visual content to communicate messages and brand identity effectively." },
            { title: "UI/UX Design", description: "Architect user journeys that ensure intuitive navigation and high conversion." },
            { title: "MVP Development", description: "Launch core features quickly to validate market assumptions with minimal risk." },
            { title: "Web Development", description: "Build robust platforms that drive performance and scalability across devices." },
            { title: "Mobile Apps", description: "Deploy native solutions to maximize engagement on iOS and Android." },
            { title: "SaaS Architecture", description: "Structure multi-tenant systems to scale subscription models efficiently." },
            { title: "API Development", description: "Create scalable interfaces to enable seamless data exchange between systems." },
            { title: "E-commerce Solutions", description: "Implement secure sales infrastructure to automate inventory and payments." },
            { title: "CMS Implementation", description: "Integrate management tools to empower teams to update content instantly." },
            { title: "Custom Internal Tools", description: "Build specialized software to streamline unique operational workflows." },
            { title: "QA & Testing", description: "Execute rigorous protocols to ensure software stability before release." },
            { title: "DevOps Engineering", description: "Automate deployment pipelines to accelerate release cycles and reduce errors." },
        ],
    },
    {
        id: "growth",
        label: "Global Reach",
        number: "03",
        tagline: "Engineering repeatable pipelines that compound your market reach and lead velocity.",
        services: [
            { title: "Market Research", description: "Evaluate competitor landscapes to uncover actionable entry points." },
            { title: "Brand Strategy", description: "Define core identity and positioning to differentiate in crowded markets." },
            { title: "Growth Consulting", description: "Analyze market data to identify scalable revenue opportunities." },
            { title: "Funnel Architecture", description: "Map strategic buyer paths to guide leads from awareness to purchase." },
            { title: "Video & Creative Production", description: "Produce high-quality visual assets to fuel marketing campaigns." },
            { title: "SEO & Content", description: "Align site architecture and messaging to dominate organic search results." },
            { title: "Digital Marketing", description: "Execute targeted campaigns to acquire high-value customers efficiently." },
            { title: "Social Media Management", description: "Curate community interactions to amplify brand presence and trust." },
            { title: "Influencer Marketing", description: "Leverage key opinion leaders to access niche audiences authentically." },
            { title: "Email & Retention", description: "Design automated workflows to maximize customer lifetime value." },
        ],
    },
    {
        id: "optimization",
        label: "Business Scale",
        number: "04",
        tagline: "Hardening your infrastructure, measuring behavior, and compounding every digital asset you own.",
        services: [
            { title: "Technical Audit", description: "Evaluate system health to identify critical vulnerabilities and inefficiencies." },
            { title: "Analytics Integration", description: "Configure tracking tools to capture actionable user behavior data." },
            { title: "Security Hardening", description: "Fortify system defenses to prevent data breaches and unauthorized access." },
            { title: "Disaster Recovery", description: "Plan protocols to restore operations rapidly after system failures." },
            { title: "Performance Optimization", description: "Refine code and assets to minimize load times and latency." },
            { title: "Cloud Cost Management", description: "Audit infrastructure usage to eliminate waste and reduce hosting bills." },
            { title: "Process Automation", description: "Deploy scripts to eliminate manual tasks and streamline workflows." },
            { title: "Data Migration", description: "Transfer critical information securely between systems without downtime." },
            { title: "Conversion Optimization", description: "Test and iterate interface elements to increase user action rates." },
            { title: "Accessibility Compliance", description: "Ensure digital assets meet standards for users with disabilities." },
        ],
    },
    {
        id: "talent",
        label: "Talent Management",
        number: "05",
        tagline: "Optimizing human resource allocation and workforce capability to drive sustained organizational growth.",
        services: [
            { title: "Strategic Workforce", description: "Align hiring and staffing plans with long-term business objectives." },
            { title: "HR Strategy & Sourcing", description: "Design comprehensive recruitment systems to attract top-tier global talent." },
            { title: "Skill Gap Assessment", description: "Evaluate team capabilities to identify targeted training and hiring needs." },
            { title: "Employee Development", description: "Create structured growth paths to maximize retention and leadership potential." },
        ],
    },
    {
        id: "finance",
        label: "Financial Planning",
        number: "06",
        tagline: "Securing fiscal health through strategic analysis, regulatory compliance, and optimized capital management.",
        services: [
            { title: "CashFlow Analysis", description: "Monitor liquidity cycles to ensure stable operations and strategic investments." },
            { title: "Tax Optimization", description: "Restructure financial activity to minimize tax burdens legally and efficiently." },
            { title: "Multi-Currency Handling", description: "Manage cross-border transactions and mitigate foreign exchange risks." },
            { title: "Audit Support", description: "Prepare and reconcile financial records for seamless regulatory compliance." },
        ],
    },
    {
        id: "logistics",
        label: "Custom & Logistics",
        number: "07",
        tagline: "Engineering efficient supply chain infrastructures from warehousing to global transit routes.",
        services: [
            { title: "Supply Chain", description: "Streamline end-to-end procurement and distribution for maximum efficiency." },
            { title: "Customs Brokerage", description: "Navigate international trade regulations to clear goods without delays." },
            { title: "Warehousing Solution", description: "Optimize inventory storage and fulfillment operations securely." },
            { title: "Route Optimization", description: "Design transportation networks to reduce transit times and fuel costs." },
        ],
    },
    {
        id: "buy_sell",
        label: "Company Buy & Sell",
        number: "08",
        tagline: "Facilitating high-value corporate acquisitions, valuations, and strategic exits.",
        services: [
            { title: "Market Asset Takeover", description: "Identify and acquire profitable businesses to rapidly expand market share." },
            { title: "Enterprise Valuation", description: "Determine accurate corporate worth using robust financial modeling." },
            { title: "Equity Share Transfer", description: "Execute complex ownership transitions smoothly and securely." },
            { title: "Exit Strategy Planning", description: "Architect lucrative liquidations, mergers, or successions for founders." },
        ],
    },
];

const WhatWeDo = ({ isDarkMode }: { isDarkMode: boolean }) => {
    const [activeCategory, setActiveCategory] = useState("legal");

    const current = categories.find((c) => c.id === activeCategory)!;

    return (
        <section className="w-full flex flex-col min-h-[80vh]">
            {/* ── Category Tab Bar ─────────────────────── */}
            <div className="flex w-full border-b border-black/8">
                {categories.map((cat) => (
                    <button
                        key={cat.id}
                        onClick={() => setActiveCategory(cat.id)}
                        className={`flex-1 min-w-0 flex flex-col gap-0.5 px-2 md:px-4 py-3 md:py-4 border-r border-black/8 text-left transition-colors duration-200 group ${activeCategory === cat.id
                            ? "bg-third dark:bg-white text-white dark:text-black"
                            : "bg-white text-third hover:bg-black/3"
                            }`}
                    >
                        <span className={`text-[8px] md:text-[9px] font-black uppercase tracking-widest ${activeCategory === cat.id ? "opacity-50" : "text-third/40"
                            }`}>
                            {cat.number}
                        </span>
                        <span className="w-full text-[9px] md:text-[11px] lg:text-xs font-black uppercase tracking-tight truncate">
                            {cat.label}
                        </span>
                    </button>
                ))}
            </div>

            {/* ── Category Header ──────────────────────── */}
            <div className="flex items-end justify-between px-8 md:px-10 pt-10 pb-6 border-b border-black/8">
                <div className="flex flex-col gap-2">
                    <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-primary rounded-sm" />
                        <span className="text-[10px] text-third/40 font-bold uppercase tracking-widest">
                            {current.number} / {categories.length.toString().padStart(2, "0")}
                        </span>
                    </div>
                    <h2 className="text-3xl md:text-5xl font-black text-third tracking-tight uppercase leading-none">
                        {current.label}
                    </h2>
                    <p className="text-xs text-third/50 font-medium mt-1 max-w-sm">
                        {current.tagline}
                    </p>
                </div>
                <span className="hidden md:block text-[6rem] font-black text-third/[0.04] select-none leading-none">
                    {current.number}
                </span>
            </div>

            {/* ── Services Grid ────────────────────────── */}
            <div className="flex-1 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3">
                {current.services.map((service, index) => (
                    <div
                        key={service.title}
                        className="group relative flex flex-col gap-3 p-6 md:p-8 border-b border-r border-black/8 hover:bg-black/[0.02] transition-colors duration-200 cursor-default"
                    >
                        {/* Index + Arrow */}
                        <div className="flex items-start justify-between">
                            <span className="text-[9px] font-black text-primary uppercase tracking-widest">
                                {String(index + 1).padStart(2, "0")}
                            </span>
                            <ArrowUpRight className="w-3.5 h-3.5 text-third/15 group-hover:text-primary group-hover:scale-110 transition-all duration-200" />
                        </div>

                        {/* Title */}
                        <h3 className="text-sm font-black text-third tracking-tight uppercase leading-snug">
                            {service.title}
                        </h3>

                        {/* Description */}
                        <p className="text-[11px] text-third/55 leading-relaxed font-medium">
                            {service.description}
                        </p>

                        {/* Hover accent */}
                        <div className="absolute bottom-0 left-0 h-[2px] w-0 group-hover:w-full bg-primary transition-all duration-500" />
                    </div>
                ))}
            </div>

            {/* ── Footer CTA ───────────────────────────── */}
            <div className="flex items-center justify-between border-t border-black/8 px-8 md:px-10 py-5 bg-white">
                <p className="text-xs text-third/40 font-medium">
                    {current.services.length} services in this category
                </p>
                <Link
                    href="/work"
                    className="flex items-center gap-2 bg-primary text-white text-[10px] font-black uppercase tracking-widest px-5 py-2.5 rounded-sm hover:bg-primary/90 active:scale-95 transition-all duration-200"
                >
                    Get started <ArrowUpRight className="w-3 h-3" />
                </Link>
            </div>
        </section>
    );
};

export default WhatWeDo;
