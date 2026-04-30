"use client";

import React from "react";
import {
    Framer,
    Dribbble,
    Github,
    Chrome,
    Star,
    Zap,
    ShieldCheck,
    Globe,
    Award
} from "lucide-react";

interface TickerItem {
    icon: React.ReactNode;
    title: string;
    subtitle: string;
    color?: string;
}

const TICKER_CONTENT: Record<string, TickerItem[]> = {
    Overview: [
        { icon: <Framer className="w-5 h-5" />, title: "Framer", subtitle: "Professional Partner", color: "text-[#00AFFF]" },
        { icon: <Zap className="w-5 h-5 fill-current" />, title: "Webflow", subtitle: "Professional Partner", color: "text-[#4353FF]" },
        { icon: <Globe className="w-5 h-5" />, title: "Behance", subtitle: "Top Team On Behance", color: "text-[#0057FF]" },
        { icon: <Dribbble className="w-5 h-5" />, title: "Dribbble", subtitle: "Top Team On Dribbble", color: "text-[#EA4C89]" },
        { icon: <Award className="w-5 h-5 fill-current" />, title: "Clutch", subtitle: "Reviewed On ★★★★★", color: "text-[#FF4100]" },
        { icon: <Chrome className="w-5 h-5" />, title: "Google", subtitle: "Reviewed On ★★★★★", color: "text-[#4285F4]" },
    ],
    "What We Do": [
        { icon: <ShieldCheck className="w-5 h-5" />, title: "Legal Bedrock", subtitle: "100% Compliance Assured", color: "text-primary" },
        { icon: <Zap className="w-5 h-5" />, title: "Digital Product", subtitle: "High-Performance Assets", color: "text-primary" },
        { icon: <Globe className="w-5 h-5" />, title: "Growth Engine", subtitle: "Market Dominance Layer", color: "text-primary" },
        { icon: <Star className="w-5 h-5 fill-current" />, title: "Optimization", subtitle: "Infinite Scaling Prep", color: "text-primary" },
    ],
    "Industry": [
        { icon: <Globe className="w-5 h-5" />, title: "Real Estate", subtitle: "Lead Velocity & MLS Sync", color: "text-[#41B883]" },
        { icon: <Award className="w-5 h-5" />, title: "Healthcare", subtitle: "HIPAA Compliant Portals", color: "text-[#118AB2]" },
        { icon: <Zap className="w-5 h-5" />, title: "E-Commerce", subtitle: "Scaling T3 Retail Models", color: "text-[#FFD166]" },
        { icon: <ShieldCheck className="w-5 h-5" />, title: "FinTech", subtitle: "Robust Transaction Layers", color: "text-[#073B4C]" },
    ],
    "Our DNA": [
        { icon: <ShieldCheck className="w-5 h-5" />, title: "Ownership", subtitle: "No Hidden Processes", color: "text-primary" },
        { icon: <Globe className="w-5 h-5" />, title: "Transparency", subtitle: "Live Roadmap Access", color: "text-primary" },
        { icon: <Zap className="w-5 h-5" />, title: "Velocity", subtitle: "Refuse Mediocrity", color: "text-primary" },
        { icon: <Award className="w-5 h-5" />, title: "Impact", subtitle: "Wow Results Only", color: "text-primary" },
    ],
    "Careers": [
        { icon: <Star className="w-5 h-5 fill-current" />, title: "Hiring: Tech", subtitle: "Full-Stack Engineers Wanted", color: "text-[#FF4100]" },
        { icon: <Star className="w-5 h-5 fill-current" />, title: "Hiring: Creative", subtitle: "Senior Product Designers", color: "text-[#EA4C89]" },
        { icon: <Globe className="w-5 h-5" />, title: "Remote First", subtitle: "Global Distributed Team", color: "text-third/60" },
    ],
    "Become A Partner": [
        { icon: <Globe className="w-5 h-5" />, title: "White Label", subtitle: "Invisible Tech Execution", color: "text-primary" },
        { icon: <Zap className="w-5 h-5" />, title: "Rapid Launch", subtitle: "Go-to-Market in Days", color: "text-primary" },
        { icon: <ShieldCheck className="w-5 h-5" />, title: "Enterprise Grade", subtitle: "Secure Partner Infrastructure", color: "text-primary" },
    ],
    "Policies": [
        { icon: <ShieldCheck className="w-5 h-5" />, title: "Data Security", subtitle: "Encrypted & Secured", color: "text-third/40" },
        { icon: <Globe className="w-5 h-5" />, title: "Privacy First", subtitle: "ISO 27001 Methodology", color: "text-third/40" },
        { icon: <Award className="w-5 h-5" />, title: "Legal Integrity", subtitle: "Global Standard Terms", color: "text-third/40" },
    ]
};

const NewsTicker = ({ activeTab, isDarkMode }: { activeTab: string; isDarkMode: boolean }) => {
    // Fallback to Overview content if tab doesn't have specialized news
    const items = TICKER_CONTENT[activeTab] || TICKER_CONTENT["Overview"];

    return (
        <div className={`w-full h-16 border-b transition-colors duration-500 overflow-hidden flex items-center ${isDarkMode ? "bg-black/40 border-white/5" : "bg-white border-black/5"
            }`}>
            <div className="flex animate-marquee whitespace-nowrap">
                {[...items, ...items, ...items].map((item, idx) => (
                    <div
                        key={idx}
                        className={`flex items-center gap-3 px-12 border-r border-dashed last:border-r-0 transition-colors duration-500 ${isDarkMode ? "border-white/10" : "border-black/5"
                            }`}
                    >
                        <div className={`${item.color || (isDarkMode ? "text-white/60" : "text-third/60")}`}>
                            {item.icon}
                        </div>
                        <div className="flex flex-col">
                            <span className={`text-[11px] font-black tracking-tight uppercase ${isDarkMode ? "text-white" : "text-third"
                                }`}>
                                {item.title}
                            </span>
                            <span className={`text-[9px] font-bold uppercase tracking-wider opacity-40 ${isDarkMode ? "text-white" : "text-third"
                                }`}>
                                {item.subtitle}
                            </span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default NewsTicker;
