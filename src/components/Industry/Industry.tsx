"use client";

import React, { useState } from "react";
import {
    Stethoscope,
    GraduationCap,
    ArrowUpRight,
    Users,
    Briefcase,
    Store,
    Globe,
    Utensils,
    UserCheck
} from "lucide-react";

const industries = [
    {
        id: "educationconsultancy",
        label: "Education Consultancy",
        icon: <GraduationCap className="w-5 h-5" />,
        tagline: "Bridging students and institutions through expert guidance and digital tools.",
        services: [
            { name: "Student Counseling Platforms", desc: "Digital portals enabling advisors to guide students through course and university selection." },
            { name: "Application Tracking Systems", desc: "End-to-end dashboards managing student applications across multiple institutions." },
            { name: "Visa & Documentation Support Tools", desc: "Workflow automation for visa applications, SOP drafting, and document checklists." },
            { name: "Study Abroad Portals", desc: "Discovery platforms helping students explore programs, scholarships, and destinations." },
            { name: "Test Preparation Platforms", desc: "Adaptive practice tools for IELTS, TOEFL, SAT, and other standardized exams." },
            { name: "CRM for Consultancies", desc: "Lead management and follow-up systems tailored for education agencies." },
            { name: "Alumni & Community Networks", desc: "Engagement platforms connecting graduates with current students and institutions." }
        ]
    },
    {
        id: "manpoweragencies",
        label: "Manpower Agencies",
        icon: <UserCheck className="w-5 h-5" />,
        tagline: "Streamlining workforce deployment and talent matching at scale.",
        services: [
            { name: "Candidate Recruitment Portals", desc: "Job listing and applicant tracking platforms built for high-volume recruitment." },
            { name: "Worker Deployment Management", desc: "Systems to assign, track, and manage deployed workers across client sites." },
            { name: "Compliance & Documentation Automation", desc: "Tools for managing contracts, work permits, and regulatory filings." },
            { name: "Payroll & Remittance Integration", desc: "Automated payroll processing with multi-currency remittance support." },
            { name: "Employer-Agency Dashboards", desc: "Client portals for real-time workforce visibility and performance reporting." },
            { name: "Skills Assessment Platforms", desc: "Online testing and certification tools to verify candidate competencies." },
            { name: "Overseas Placement Support Tools", desc: "End-to-end platforms managing foreign job placements, visa logistics, and pre-departure briefings." }
        ]
    },
    {
        id: "healthcare",
        label: "Health Care",
        icon: <Stethoscope className="w-5 h-5" />,
        tagline: "Digitizing patient care and clinical efficiency.",
        services: [
            { name: "Telemedicine Development", desc: "Remote consultation platforms connecting patients with certified professionals." },
            { name: "Staffing Platform Development", desc: "Intelligent systems to recruit, vet, and deploy medical staff at scale." },
            { name: "Homecare Software Development", desc: "Mobile-first tools for caregivers managing in-home patient visits." },
            { name: "Pharmacy Inventory Development", desc: "Automated stock control and dispensing management for pharmacies." },
            { name: "Patient Management Development", desc: "End-to-end EMR systems that streamline clinical workflows." },
            { name: "Telehealth App Development", desc: "HIPAA-compliant video and messaging apps for virtual care delivery." },
            { name: "Eldercare App Development", desc: "Companion and monitoring solutions for aging populations." }
        ]
    },
    {
        id: "food",
        label: "Food & Restaurants",
        icon: <Utensils className="w-5 h-5" />,
        tagline: "Transforming dining experiences through intelligent technology.",
        services: [
            { name: "Online Ordering Systems", desc: "Branded order portals that bypass third-party commissions." },
            { name: "Restaurant Management Software", desc: "Table, staff, and kitchen management in a single unified platform." },
            { name: "Food Delivery App Development", desc: "Multi-zone delivery apps with real-time tracking for fleets." },
            { name: "Menu & Recipe Management", desc: "Dynamic menu tools with nutritional data and pricing automation." },
            { name: "Cloud Kitchen Infrastructure", desc: "Operational tech for ghost kitchens handling multiple brands." },
            { name: "Loyalty & Pre-order Systems", desc: "Subscription and pre-order flows that stabilize revenue for restaurants." },
            { name: "Table Reservation Platforms", desc: "Smart booking systems with waitlist and capacity controls." }
        ]
    }
];

const NepalTiers = [
    {
        id: "t1",
        tier: "T1",
        label: "Enterprise & Institutional",
        description: "Banks, Insurance companies, Government bodies, and Large-Scale Manufacturing units.",
        icon: <Globe className="w-5 h-5" />,
        color: "bg-primary"
    },
    {
        id: "t2",
        tier: "T2",
        label: "SMEs & Established Business",
        description: "Retail chains, Medium manufacturing, Hospitality groups, and Professional service firms.",
        icon: <Briefcase className="w-5 h-5" />,
        color: "bg-primary"
    },
    {
        id: "t3",
        tier: "T3",
        label: "Micro & Social Sellers",
        description: "Instagram/Facebook resellers, Home-based startups, and individual service providers.",
        icon: <Store className="w-5 h-5" />,
        color: "bg-third"
    }
];

const Industry = ({ isDarkMode }: { isDarkMode: boolean }) => {
    const [activeId, setActiveId] = useState("educationconsultancy");

    const activeIndustry = industries.find(ind => ind.id === activeId)!;

    return (
        <section className={`w-full flex flex-col transition-colors duration-500 ${isDarkMode ? "bg-black" : "bg-white"}`}>
            {/* ── Section Header ───────────────────────────────────────── */}
            <div className="border-b border-black/8 px-8 md:px-10 pt-10 pb-8 flex items-end justify-between bg-white dark:bg-black transition-colors duration-500">
                <div className="space-y-2">
                    <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-primary rounded-sm" />
                        <span className="text-[9px] text-third/40 font-black uppercase tracking-widest">
                            Industry Verticals
                        </span>
                    </div>
                    <h2 className="text-3xl md:text-5xl font-black text-third dark:text-white tracking-tight uppercase leading-none">
                        Our Expertise
                    </h2>
                    <p className="text-xs text-third/50 font-medium max-w-sm">
                        Building specialized solutions across {industries.length} globally recognized verticals and local market tiers.
                    </p>
                </div>
                <span className="hidden md:block text-[6rem] font-black text-third/[0.04] dark:text-white/[0.04] select-none leading-none">
                    03
                </span>
            </div>

            {/* ── Main Industry Browser ────────────────────────────────── */}
            <div className="flex flex-col lg:flex-row border-b border-black/8 bg-white dark:bg-black">
                {/* Side Navigation — scrollable */}
                <div className="w-full lg:w-64 xl:w-72 border-r border-black/8 flex flex-col lg:max-h-[680px] lg:overflow-y-auto">
                    {industries.map((ind) => (
                        <button
                            key={ind.id}
                            onClick={() => setActiveId(ind.id)}
                            className={`flex items-center gap-3 px-6 py-4 text-left transition-all duration-300 relative group flex-shrink-0 ${activeId === ind.id
                                ? "bg-[#f4f7ff] dark:bg-white/5 border-r-4 border-primary"
                                : "hover:bg-black/[0.02] dark:hover:bg-white/[0.02]"
                                }`}
                        >
                            <div className={`p-2 rounded-xl transition-colors flex-shrink-0 ${activeId === ind.id ? "bg-primary text-white" : "text-third/40 dark:text-white/40 group-hover:text-primary"
                                }`}>
                                {ind.icon}
                            </div>
                            <span className={`text-sm font-black uppercase tracking-tight leading-tight ${activeId === ind.id ? "text-third dark:text-white" : "text-third/60 dark:text-white/60"
                                }`}>
                                {ind.label}
                            </span>
                        </button>
                    ))}
                </div>

                {/* Content Panel */}
                <div className="flex-1 p-8 md:p-10 lg:p-14 bg-[#f4f7ff] dark:bg-white/[0.02] flex flex-col gap-8 min-h-[500px]">
                    <div className="space-y-2">
                        <h3 className="text-3xl md:text-4xl font-black text-third dark:text-white tracking-tighter uppercase">
                            {activeIndustry.label}
                        </h3>
                        <p className="text-sm font-medium text-third/60 dark:text-white/60">
                            {activeIndustry.tagline}
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {activeIndustry.services.map((service, i) => (
                            <div
                                key={i}
                                className="group flex flex-col gap-1.5 p-4 rounded-xl bg-white dark:bg-white/[0.03] border border-black/5 dark:border-white/5 hover:border-primary/30 hover:shadow-sm transition-all duration-200 cursor-default"
                            >
                                <div className="flex items-start justify-between">
                                    <span className="text-[9px] font-black text-primary uppercase tracking-widest">
                                        {String(i + 1).padStart(2, "0")}
                                    </span>
                                    <ArrowUpRight className="w-3 h-3 text-third/10 group-hover:text-primary transition-colors" />
                                </div>
                                <h4 className="text-xs font-black text-third dark:text-white uppercase tracking-tight leading-tight">
                                    {service.name}
                                </h4>
                                <p className="text-[11px] text-third/50 dark:text-white/50 font-medium leading-relaxed">
                                    {service.desc}
                                </p>
                            </div>
                        ))}
                    </div>

                    <div className="mt-auto pt-4 flex items-center gap-2 border-t border-black/5 dark:border-white/5">
                        <span className="text-[10px] font-bold text-third/30 dark:text-white/30 uppercase tracking-widest">
                            {activeIndustry.services.length} capabilities in {activeIndustry.label}
                        </span>
                    </div>
                </div>
            </div>

            {/* ── Nepal Market Tiers ───────────────────────────────────── */}
            <div className="p-8 md:p-12 lg:p-16 bg-white dark:bg-black">
                <div className="flex flex-col md:flex-row gap-8 items-end mb-12">
                    <div className="space-y-2 flex-1">
                        <div className="flex items-center gap-2">
                            <span className="text-[10px] font-black text-primary uppercase tracking-[0.3em]">Tier Mapping</span>
                        </div>
                        <h2 className="text-4xl font-black text-third dark:text-white tracking-tighter uppercase">
                            Nepal Market Layers
                        </h2>
                    </div>
                    <p className="text-xs font-bold text-third/40 dark:text-white/40 uppercase tracking-widest max-w-sm text-right">
                        Specialized support for every layer of the local economy.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {NepalTiers.map((tier) => (
                        <div
                            key={tier.id}
                            className={`p-8 rounded-[2.5rem] border-2 flex flex-col gap-6 group hover:translate-y-[-4px] transition-all duration-300 ${isDarkMode ? "bg-white/[0.02] border-white/10" : "bg-white border-black/5 shadow-xl hover:shadow-2xl"
                                }`}
                        >
                            <div className="flex items-center justify-between">
                                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-white ${tier.color} shadow-lg shadow-black/10`}>
                                    {tier.icon}
                                </div>
                                <span className="text-[10px] font-black text-third/20 dark:text-white/20 uppercase tracking-[0.5em]">{tier.tier}</span>
                            </div>
                            <div className="space-y-4">
                                <h3 className="text-xl font-black text-third dark:text-white leading-tight uppercase">
                                    {tier.label}
                                </h3>
                                <div className="w-8 h-1 bg-primary/20" />
                                <p className="text-xs font-medium text-third/60 dark:text-white/60 leading-relaxed">
                                    {tier.description}
                                </p>
                            </div>
                            <div className="mt-auto pt-6 flex items-center gap-2 text-[10px] font-black tracking-widest text-primary uppercase opacity-0 group-hover:opacity-100 transition-opacity">
                                Explore Coverage <ArrowUpRight className="w-4 h-4" />
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* ── Section Footer ───────────────────────────────────────── */}
            <div className="border-t border-black/8 px-8 md:px-10 py-6 flex items-center justify-between bg-white dark:bg-black transition-colors duration-500">
                <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-primary" />
                    <span className="text-[9px] text-third/40 dark:text-white/40 font-bold uppercase tracking-widest">
                        Supporting 2,400+ businesses across {industries.length} industry verticals
                    </span>
                </div>
                <a
                    href="mailto:nepal@whoezgroup.com"
                    className="flex items-center gap-2 bg-primary text-white text-[10px] font-black uppercase tracking-widest px-5 py-2.5 rounded-sm hover:bg-primary/90 active:scale-95 transition-all duration-200"
                >
                    Discuss your vertical <ArrowUpRight className="w-3 h-3" />
                </a>
            </div>
        </section>
    );
};

export default Industry;
