"use client";

import React, { useState } from "react";
import { ArrowUpRight, ExternalLink, Globe, Smartphone, Monitor, Layers, Filter } from "lucide-react";

type ProjectCategory = "All" | "Web Platform" | "Mobile App" | "SaaS" | "Marketplace";

interface Project {
    id: string;
    title: string;
    client: string;
    category: ProjectCategory;
    industry: string;
    year: string;
    status: "Live" | "In Development" | "Completed";
    description: string;
    impact: string;
    tags: string[];
    icon: React.ReactNode;
    accentColor: string;
}

const projects: Project[] = [
    {
        id: "whoez-marketplace",
        title: "Whoez Marketplace",
        client: "Whoez Group",
        category: "Marketplace",
        industry: "E-Commerce",
        year: "2024",
        status: "Live",
        description: "Multi-vendor digital marketplace connecting buyers and sellers across Nepal with integrated payment, logistics, and KYC workflows.",
        impact: "2,400+ active sellers onboarded in first quarter",
        tags: ["Next.js", "Node.js", "PostgreSQL", "Stripe", "Esewa"],
        icon: <Globe className="w-5 h-5" />,
        accentColor: "from-blue-500/10 to-indigo-500/5"
    },
    {
        id: "meditrack",
        title: "MediTrack HMS",
        client: "Confidential Healthcare Group",
        category: "Web Platform",
        industry: "Healthcare",
        year: "2024",
        status: "Live",
        description: "Cloud-based hospital management system with patient records, appointment scheduling, staff management, and pharmacy inventory integration.",
        impact: "Reduced patient wait times by 38% across 4 branches",
        tags: ["React", "Express", "MongoDB", "Twilio", "Redis"],
        icon: <Monitor className="w-5 h-5" />,
        accentColor: "from-emerald-500/10 to-green-500/5"
    },
    {
        id: "treknepal",
        title: "TrekNepal Booking Engine",
        client: "Trek Nepal Pvt. Ltd.",
        category: "Web Platform",
        industry: "Travel & Tourism",
        year: "2024",
        status: "Live",
        description: "End-to-end tour booking platform with itinerary builder, guide availability management, group packaging, and secure online payments.",
        impact: "NPR 4.2M in bookings processed within 6 months of launch",
        tags: ["Next.js", "Prisma", "Khalti", "AWS S3", "Vercel"],
        icon: <Globe className="w-5 h-5" />,
        accentColor: "from-orange-500/10 to-amber-500/5"
    },
    {
        id: "finflow",
        title: "FinFlow Lending Platform",
        client: "Confidential MFI",
        category: "SaaS",
        industry: "Fintech",
        year: "2023",
        status: "Completed",
        description: "Micro-lending SaaS with automated credit scoring, loan disbursement workflows, repayment tracking, and NRB-compliant reporting modules.",
        impact: "Loan processing time cut from 5 days to 4 hours",
        tags: ["React", "Django", "PostgreSQL", "Celery", "Docker"],
        icon: <Layers className="w-5 h-5" />,
        accentColor: "from-violet-500/10 to-purple-500/5"
    },
    {
        id: "swiftdeliver",
        title: "SwiftDeliver Driver App",
        client: "Logistics Startup (NDA)",
        category: "Mobile App",
        industry: "Logistics",
        year: "2024",
        status: "Live",
        description: "Cross-platform driver-facing delivery application with real-time route optimization, proof-of-delivery capture, and fleet dashboard integration.",
        impact: "Average delivery time reduced by 22% across Kathmandu Valley",
        tags: ["React Native", "Google Maps SDK", "Firebase", "Node.js"],
        icon: <Smartphone className="w-5 h-5" />,
        accentColor: "from-cyan-500/10 to-sky-500/5"
    },
    {
        id: "agrilink",
        title: "AgriLink Farmer Portal",
        client: "Agri Cooperative Society",
        category: "Web Platform",
        industry: "Agriculture",
        year: "2023",
        status: "Completed",
        description: "Digital marketplace and advisory platform connecting smallholder farmers to bulk buyers, with crop price feeds, weather alerts, and input procurement tools.",
        impact: "1,200+ farmers registered across 12 districts",
        tags: ["Vue.js", "Laravel", "MySQL", "OpenWeather API"],
        icon: <Globe className="w-5 h-5" />,
        accentColor: "from-lime-500/10 to-green-500/5"
    },
    {
        id: "learnhub",
        title: "LearnHub LMS",
        client: "Private Academy Group",
        category: "SaaS",
        industry: "EdTech",
        year: "2024",
        status: "In Development",
        description: "Multi-institution learning management system with live classrooms, quiz engines, progress tracking, and parent-teacher communication modules.",
        impact: "Projected 3,000+ student enrollments at launch",
        tags: ["Next.js", "WebRTC", "Prisma", "S3", "Stripe"],
        icon: <Layers className="w-5 h-5" />,
        accentColor: "from-rose-500/10 to-pink-500/5"
    },
    {
        id: "propfind",
        title: "PropFind Real Estate Portal",
        client: "Realty Network Nepal",
        category: "Web Platform",
        industry: "Real Estate",
        year: "2023",
        status: "Completed",
        description: "Property listing and transaction platform with virtual tour integration, agent CRM, mortgage calculator, and verified buyer/seller matching.",
        impact: "800+ listings published and 120 verified transactions in Year 1",
        tags: ["Next.js", "Sanity CMS", "Mapbox", "Prisma", "Vercel"],
        icon: <Monitor className="w-5 h-5" />,
        accentColor: "from-yellow-500/10 to-amber-500/5"
    },
    {
        id: "fitpulse",
        title: "FitPulse Gym App",
        client: "FitZone Chain (NDA)",
        category: "Mobile App",
        industry: "Fitness & Wellness",
        year: "2024",
        status: "Live",
        description: "Member-facing fitness application with class booking, workout plans, nutrition tracking, wearable sync, and loyalty rewards program.",
        impact: "4.7 App Store rating with 5,000+ active users in 3 months",
        tags: ["Flutter", "Firebase", "HealthKit", "Stripe", "Node.js"],
        icon: <Smartphone className="w-5 h-5" />,
        accentColor: "from-fuchsia-500/10 to-purple-500/5"
    }
];

const categories: ProjectCategory[] = ["All", "Web Platform", "Mobile App", "SaaS", "Marketplace"];

const statusColors: Record<Project["status"], string> = {
    "Live": "bg-emerald-500/10 text-emerald-600 border border-emerald-500/20",
    "In Development": "bg-amber-500/10 text-amber-600 border border-amber-500/20",
    "Completed": "bg-third/5 text-third/50 border border-black/8"
};

const ProjectCard = ({ project, isDarkMode }: { project: Project; isDarkMode: boolean }) => (
    <div className={`group relative flex flex-col gap-5 p-6 md:p-8 rounded-2xl border border-black/8 dark:border-white/8 overflow-hidden hover:border-primary/30 hover:shadow-xl transition-all duration-300 cursor-default ${isDarkMode ? "bg-white/[0.02]" : "bg-white"}`}>
        {/* Gradient accent */}
        <div className={`absolute inset-0 bg-gradient-to-br ${project.accentColor} opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`} />

        {/* Top row */}
        <div className="relative flex items-start justify-between gap-4">
            <div className={`p-2.5 rounded-xl bg-primary/10 text-primary flex-shrink-0`}>
                {project.icon}
            </div>
            <div className="flex items-center gap-2 ml-auto">
                <span className={`text-[9px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full ${statusColors[project.status]}`}>
                    {project.status}
                </span>
                <ArrowUpRight className="w-4 h-4 text-third/10 group-hover:text-primary transition-colors" />
            </div>
        </div>

        {/* Content */}
        <div className="relative flex flex-col gap-2">
            <div className="flex items-center gap-2">
                <span className="text-[9px] font-black text-primary uppercase tracking-widest">{project.industry}</span>
                <span className="text-third/20 dark:text-white/20">·</span>
                <span className="text-[9px] font-bold text-third/30 dark:text-white/30 uppercase tracking-widest">{project.year}</span>
            </div>
            <h3 className="text-lg font-black text-third dark:text-white uppercase tracking-tight leading-tight">
                {project.title}
            </h3>
            <p className="text-[10px] font-semibold text-primary/70 uppercase tracking-widest">
                {project.client}
            </p>
            <p className="text-[11px] text-third/55 dark:text-white/55 font-medium leading-relaxed mt-1">
                {project.description}
            </p>
        </div>

        {/* Impact */}
        <div className="relative px-4 py-3 rounded-xl bg-primary/[0.05] border border-primary/10">
            <p className="text-[10px] font-black text-primary uppercase tracking-wider">Impact</p>
            <p className="text-[11px] text-third/70 dark:text-white/70 font-semibold mt-0.5">{project.impact}</p>
        </div>

        {/* Tags */}
        <div className="relative flex flex-wrap gap-1.5 mt-auto">
            {project.tags.map((tag) => (
                <span key={tag} className="text-[9px] font-bold text-third/40 dark:text-white/40 uppercase tracking-widest bg-black/[0.03] dark:bg-white/[0.05] px-2 py-1 rounded-md">
                    {tag}
                </span>
            ))}
        </div>

        {/* Hover bottom line */}
        <div className="absolute bottom-0 left-0 h-[2px] w-0 group-hover:w-full bg-primary transition-all duration-500" />
    </div>
);

const Project = ({ isDarkMode }: { isDarkMode: boolean }) => {
    const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");

    const filtered = activeCategory === "All" ? projects : projects.filter(p => p.category === activeCategory);
    const liveCount = projects.filter(p => p.status === "Live").length;

    return (
        <section className={`w-full flex flex-col transition-colors duration-500 ${isDarkMode ? "bg-black" : "bg-white"}`}>
            {/* ── Section Header ─────────────────────────────────────── */}
            <div className="border-b border-black/8 px-8 md:px-10 pt-10 pb-8 flex items-end justify-between bg-white dark:bg-black">
                <div className="space-y-2">
                    <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-primary rounded-sm" />
                        <span className="text-[9px] text-third/40 font-black uppercase tracking-widest">
                            Portfolio
                        </span>
                    </div>
                    <h2 className="text-3xl md:text-5xl font-black text-third dark:text-white tracking-tight uppercase leading-none">
                        Our Projects
                    </h2>
                    <p className="text-xs text-third/50 font-medium max-w-sm">
                        A curated showcase of digital ventures, platforms, and products we've engineered across global industries.
                    </p>
                </div>
                <div className="hidden md:flex flex-col items-end gap-3">
                    <span className="text-[6rem] font-black text-third/[0.04] dark:text-white/[0.04] select-none leading-none">04</span>
                </div>
            </div>

            {/* ── Stats Bar ──────────────────────────────────────────── */}
            <div className="grid grid-cols-3 border-b border-black/8 bg-white dark:bg-black">
                {[
                    { label: "Total Projects", value: projects.length + "+" },
                    { label: "Currently Live", value: liveCount },
                    { label: "Industries Served", value: new Set(projects.map(p => p.industry)).size + "+" }
                ].map(stat => (
                    <div key={stat.label} className="flex flex-col items-center justify-center py-6 px-4 border-r border-black/8 last:border-r-0">
                        <span className="text-2xl md:text-3xl font-black text-third dark:text-white">{stat.value}</span>
                        <span className="text-[9px] text-third/40 dark:text-white/40 font-bold uppercase tracking-widest mt-1">{stat.label}</span>
                    </div>
                ))}
            </div>

            {/* ── Filter Bar ─────────────────────────────────────────── */}
            <div className="flex items-center gap-3 px-8 md:px-10 py-5 border-b border-black/8 bg-white dark:bg-black overflow-x-auto">
                <Filter className="w-3.5 h-3.5 text-third/30 dark:text-white/30 flex-shrink-0" />
                {categories.map(cat => (
                    <button
                        key={cat}
                        onClick={() => setActiveCategory(cat)}
                        className={`flex-shrink-0 text-[10px] font-black uppercase tracking-widest px-4 py-2 rounded-sm transition-all duration-200 ${activeCategory === cat
                            ? "bg-primary text-white"
                            : "text-third/40 dark:text-white/40 hover:text-primary hover:bg-primary/5"
                            }`}
                    >
                        {cat}
                        {cat === "All" ? ` (${projects.length})` : ` (${projects.filter(p => p.category === cat).length})`}
                    </button>
                ))}
            </div>

            {/* ── Projects Grid ──────────────────────────────────────── */}
            <div className="p-6 md:p-10 bg-black/[0.015] dark:bg-white/[0.01]">
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 md:gap-6">
                    {filtered.map(project => (
                        <ProjectCard key={project.id} project={project} isDarkMode={isDarkMode} />
                    ))}
                </div>

                {/* Empty state */}
                {filtered.length === 0 && (
                    <div className="flex flex-col items-center justify-center py-24">
                        <p className="text-third/30 dark:text-white/30 font-black uppercase tracking-widest text-sm">No projects in this category</p>
                    </div>
                )}
            </div>

            {/* ── Section Footer ─────────────────────────────────────── */}
            <div className="border-t border-black/8 px-8 md:px-10 py-6 flex items-center justify-between bg-white dark:bg-black">
                <p className="text-[9px] text-third/40 dark:text-white/40 font-bold uppercase tracking-widest">
                    All client names marked NDA are anonymized by agreement
                </p>
                <a
                    href="mailto:nepal@whoezgroup.com"
                    className="flex items-center gap-2 bg-primary text-white text-[10px] font-black uppercase tracking-widest px-5 py-2.5 rounded-sm hover:bg-primary/90 active:scale-95 transition-all duration-200"
                >
                    Start a project <ArrowUpRight className="w-3 h-3" />
                </a>
            </div>
        </section>
    );
};

export default Project;
