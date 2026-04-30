"use client";

import React, { useState } from "react";
import { Search, X, BookOpen, ArrowUpRight, Plus } from "lucide-react";

/**
 * RECOMMENDED LOGO SPECIFICATIONS:
 * Dimensions: 512x512 pixels (Square) or 512x256 pixels (Horizontal)
 * Format: Transparent PNG
 * Placement: public/Case Study Logos/
 */

const CASE_STUDIES = [
    {
        id: 1,
        title: "Udyami Manch",
        subtitle: "Entrepreneur Platform",
        color: "bg-[#991C21]",
        sideColor: "bg-[#7d161a]",
        accent: "bg-[#991C21]/40",
        logo: "/Case Study Logos/udyamimanch.png",
        content: "Udyami Manch is a unified digital platform dedicated to empowering entrepreneurs. By providing a comprehensive operational framework, we enable visionaries to orchestrate their business growth with absolute confidence. This case study explores how our unified ecosystem facilitates strategic networking, resource management, and enterprise sovereignty for a new generation of business leaders.",
        author: "Abhishek Prasai",
        date: "2024-03-15",
        category: "Entrepreneurship"
    },
    {
        id: 2,
        title: "Purbeli Pariwar",
        subtitle: "YouTube Channel",
        color: "bg-white",
        sideColor: "bg-third",
        textColor: "text-third",
        logo: "/Case Study Logos/purbelipariwar.png",
        content: "Purbeli Pariwar represents the digital transformation of cultural storytelling through its influential YouTube presence. This case study details how we leveraged narrative-driven content strategy and community building to preserve local heritage while reaching a global audience. By integrating high-fidelity production values with authentic cultural insights, the channel has established itself as a sovereign voice in digital media.",
        author: "Whoez Design Team",
        date: "2024-02-28",
        category: "Media"
    },
    {
        id: 3,
        title: "Ezymei",
        subtitle: "Wholesale Ecommerce",
        color: "bg-white",
        sideColor: "bg-[#991C21]",
        textColor: "text-third",
        logo: "/Case Study Logos/ezymei.png",
        content: "Ezymei is a strategic overhaul of wholesale ecommerce operations. By eliminating the friction between high-volume inventory management and B2B transactions, we developed a system that automates core wholesale processes. This case study details the implementation of an 'intelligent logistics' framework that significantly increased operational throughput and secured the digital supply chain for global distribution.",
        author: "UX Research Dept",
        date: "2024-01-10",
        category: "Ecommerce"
    },
    {
        id: 4,
        title: "What's New in the Market?",
        subtitle: "Market Focus News Channel",
        color: "bg-white",
        sideColor: "bg-third/40",
        textColor: "text-third",
        logo: "/Case Study Logos/whatsnew.png",
        content: "What's New in the Market delivers real-time intelligence as a specialized market-focus news channel. By establishing a strategic validation framework, we help investors and businesses identify emerging trends with absolute precision. Our investigative reporting and trend analysis provide a critical information-edge, ensuring that market-sovereignty is achieved through superior situational awareness.",
        author: "Strategy Lead",
        date: "2023-12-05",
        category: "News"
    },
    {
        id: 5,
        title: "Koseli Pure Food",
        subtitle: "Food Company",
        color: "bg-white",
        sideColor: "bg-third",
        textColor: "text-third",
        logo: "/Case Study Logos/koseli.png",
        content: "Koseli Pure Food is committed to delivering authentic and pure food products to a global market. We established a rigorous quality control and supply chain framework that guarantees the integrity of every product. By focusing on purity and ethical sourcing, we built a brand legacy anchored in trust and health-sovereignty, ensuring that every foundation of the food supply is secured and hardened for the export market.",
        author: "Supply Chain Team",
        date: "2023-11-20",
        category: "Food & Bev"
    },
    {
        id: 6,
        title: "Janarojai Foundation",
        subtitle: "Charity",
        color: "bg-white",
        sideColor: "bg-[#991C21]",
        textColor: "text-third",
        logo: "/Case Study Logos/janarojai.png",
        content: "Janarojai Foundation operates as a strategic charity dedicated to social development. Our methodology involves building sustainable outreach frameworks that empower communities through targeted intervention and humanitarian aid. By leveraging a transparent impact-visualization model, we ensure that every contribution translates into recordable community-sovereignty and long-term social progress.",
        author: "Social Impact Lead",
        date: "2023-10-15",
        category: "Charity"
    },
];

const CATEGORIES = ["All", "Entrepreneurship", "Ecommerce", "Media", "News", "Food & Bev", "Charity"];

const CaseStudyHero = ({ isDarkMode }: { isDarkMode: boolean }) => {
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [selectedId, setSelectedId] = useState<number | null>(null);
    const [isReading, setIsReading] = useState(false);

    const filtered = CASE_STUDIES.filter(cs => {
        const matchesSearch = cs.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            cs.subtitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
            cs.category.toLowerCase().includes(searchTerm.toLowerCase());

        if (selectedCategory === "All") return matchesSearch;
        return matchesSearch && cs.category === selectedCategory;
    });

    const selectedCS = CASE_STUDIES.find(cs => cs.id === selectedId);

    const handleSelectBook = (id: number) => {
        setSelectedId(selectedId === id ? null : id);
    };

    return (
        <section className="w-full px-4 md:px-10 py-12 pb-16 transition-colors duration-500 bg-white relative overflow-hidden min-h-[800px]">
            {/* Immersive Reading Overlay */}
            {isReading && selectedCS && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-10 animate-in fade-in duration-300">
                    <div className="absolute inset-0 bg-black/80 backdrop-blur-md" onClick={() => setIsReading(false)} />
                    <div className="relative w-full max-w-4xl max-h-[90vh] bg-white rounded-xl shadow-2xl overflow-hidden flex flex-col md:flex-row transform animate-in slide-in-from-bottom-8 duration-500">
                        <div className={`w-full md:w-16 h-12 md:h-auto ${selectedCS.sideColor} flex items-center justify-center`}>
                            <p className="whitespace-nowrap md:-rotate-90 text-[10px] font-black uppercase tracking-[0.3em] text-white/60">
                                {selectedCS.category}
                            </p>
                        </div>

                        <div className="flex-1 p-8 md:p-16 overflow-y-auto">
                            <button onClick={() => setIsReading(false)} className="absolute top-6 right-6 p-2 rounded-full hover:bg-black/5 transition-colors">
                                <X className="w-6 h-6 text-third" />
                            </button>

                            <div className="space-y-6">
                                <span className="text-[10px] font-black text-[#991C21] uppercase tracking-[0.4em]">{selectedCS.category}</span>
                                <h2 className="text-3xl md:text-5xl font-medium text-third leading-tight tracking-tighter">{selectedCS.title}</h2>
                                <div className="flex items-center gap-4 text-[11px] font-bold text-third/40 uppercase tracking-widest">
                                    <span>{selectedCS.author}</span>
                                    <span className="w-1 h-1 rounded-full bg-black/10" />
                                    <span>{selectedCS.date}</span>
                                </div>
                                <div className="w-20 h-1 bg-[#991C21]/20" />
                                <p className="text-lg md:text-xl text-third/80 leading-relaxed font-serif pt-4">{selectedCS.content}</p>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            <div className="max-w-6xl mx-auto flex flex-col relative z-10">
                {/* Header Section */}
                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-12 mb-12 px-4">
                    <div className="space-y-6 max-w-2xl">
                        <div className="flex flex-col items-start gap-1">
                            <span className="text-[10px] font-black text-[#991C21] uppercase tracking-[0.5em] leading-tight select-none">ARCHIVES</span>
                            <h1 className="text-4xl md:text-6xl font-medium text-third tracking-tighter leading-none select-none">Case Study</h1>
                        </div>
                        <p className="text-sm md:text-base text-third/60 leading-relaxed font-medium">
                            At Whoez, we strive to be as transparent as possible when it comes to our strategic archives.
                            Find out everything here about their impact, methodology, and why they dominate their respective markets.
                        </p>
                    </div>

                    {/* Ads Space Available Banner */}
                    <div className="w-full lg:w-72 border border-dashed border-black/10 rounded-xl flex flex-col items-center justify-center text-center p-8 group cursor-pointer hover:border-[#991C21]/30 transition-all bg-black/[0.01] hover:bg-white hover:shadow-xl hover:shadow-black/5 relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-2 opacity-10">
                            <Plus className="w-8 h-8 text-third" />
                        </div>
                        <span className="text-[9px] font-black text-third/20 uppercase tracking-[0.5em] mb-3 group-hover:text-[#991C21] transition-colors">SPONSORED ARCHIVE</span>
                        <h4 className="text-[12px] font-black text-third/60 uppercase tracking-[0.2em] mb-6 leading-tight">AD SPACE<br />AVAILABLE</h4>
                        <button className="w-full py-3 bg-third text-white text-[10px] font-black uppercase tracking-widest rounded-lg hover:bg-[#991C21] transition-all transform group-hover:scale-105 active:scale-95 shadow-lg shadow-black/10">
                            RESERVE SLOT
                        </button>
                    </div>
                </div>

                {/* Filters & Search */}
                <div className="px-4 space-y-6 mb-12">
                    <div className="flex flex-wrap gap-2">
                        {CATEGORIES.map(cat => (
                            <button
                                key={cat}
                                onClick={() => setSelectedCategory(cat)}
                                className={`px-5 py-2.5 border transition-all duration-300 text-[11px] font-bold uppercase tracking-widest
                                    ${selectedCategory === cat
                                        ? "bg-third text-white border-third shadow-lg shadow-black/10"
                                        : "bg-white text-third/60 border-black/10 hover:border-third hover:text-third"}
                                `}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>

                    <div className="relative w-full md:w-80 group">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-third/30 group-focus-within:text-[#991C21] transition-colors" />
                        <input
                            type="text"
                            placeholder="Search archives..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-11 pr-4 py-3.5 bg-black/[0.03] border border-transparent focus:border-[#991C21]/20 focus:bg-white outline-none text-[12px] font-medium transition-all rounded-lg"
                        />
                    </div>
                </div>

                {/* Library Rack Visual */}
                <div className="relative perspective-2000 py-10 px-4">
                    <div className="absolute inset-x-0 bottom-0 h-6 bg-black/[0.04] border-t border-black/10 shadow-[0_10px_30px_rgba(0,0,0,0.1)]" />

                    <div className="flex flex-wrap items-end justify-center gap-2 md:gap-4 lg:gap-6 min-h-[400px]">
                        {filtered.length > 0 ? (
                            filtered.map((cs) => {
                                const isSelected = selectedId === cs.id;
                                return (
                                    <div
                                        key={cs.id}
                                        onClick={() => handleSelectBook(cs.id)}
                                        className={`group relative transition-all duration-700 cursor-pointer 
                                            ${isSelected ? "z-50 -translate-y-20 scale-110" : "hover:-translate-y-8 z-10"}
                                        `}
                                        style={{ transformStyle: "preserve-3d", perspective: "1000px" }}
                                    >
                                        <div className="flex shadow-[20px_20px_60px_rgba(0,0,0,0.1)] group-hover:shadow-[40px_40px_80px_rgba(0,0,0,0.2)] transition-shadow duration-700">
                                            <div className={`w-7 md:w-12 h-64 md:h-[26rem] ${cs.sideColor} rounded-l-sm flex items-center justify-center overflow-hidden border-r border-black/5 relative`}>
                                                <p className="whitespace-nowrap -rotate-90 text-[9px] md:text-sm font-black uppercase tracking-[0.2em] text-white/90">{cs.title}</p>
                                                <div className="absolute top-4 inset-x-0 h-0.5 bg-white/20" />
                                                <div className="absolute top-6 inset-x-0 h-0.5 bg-white/20" />
                                                <div className="absolute bottom-4 inset-x-0 h-0.5 bg-white/20" />
                                            </div>
                                            <div className={`w-36 md:w-48 h-64 md:h-[26rem] ${cs.color} rounded-r-sm shadow-2xl border-l border-black/5 p-6 flex flex-col justify-between overflow-hidden relative transition-transform duration-700 origin-left ${isSelected ? "rotate-y-[-20deg]" : ""}`}>
                                                <div className="space-y-4">
                                                    <div className="w-10 h-1 bg-[#991C21]/40 rounded-full" />
                                                    <div className="w-full h-12 flex items-center justify-start opacity-70">
                                                        <img
                                                            src={cs.logo}
                                                            alt={cs.title}
                                                            className="max-h-full w-auto object-contain"
                                                            onError={(e) => { (e.target as any).src = "https://ui-avatars.com/api/?name=" + cs.title + "&background=random"; }}
                                                        />
                                                    </div>
                                                </div>
                                                <div className="space-y-1">
                                                    <p className={`text-[8px] md:text-[9px] font-black uppercase tracking-widest ${cs.textColor || 'text-white'} opacity-40`}>{cs.subtitle}</p>
                                                    <h3 className={`text-base md:text-lg font-bold leading-tight ${cs.textColor || 'text-white'}`}>{cs.title}</h3>
                                                </div>
                                                <div className="pt-4 border-t border-black/5 flex items-center justify-between">
                                                    <span className={`text-[8px] font-black uppercase tracking-tighter ${cs.textColor || 'text-white'} opacity-40`}>ARCHIVE © 2024</span>
                                                    <BookOpen className={`w-3.5 h-3.5 ${cs.textColor || 'text-white'} opacity-40`} />
                                                </div>
                                                {isSelected && (
                                                    <div className="absolute inset-0 bg-black/60 backdrop-blur-sm flex flex-col items-center justify-center p-6 text-center animate-in fade-in duration-300">
                                                        <button
                                                            onClick={(e) => { e.stopPropagation(); setIsReading(true); }}
                                                            className="w-full py-4 bg-white text-third rounded-full text-[10px] font-black uppercase tracking-widest hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2"
                                                        >
                                                            READ BOOK <BookOpen className="w-3 h-3" />
                                                        </button>
                                                        <button onClick={(e) => { e.stopPropagation(); setSelectedId(null); }} className="mt-4 text-white/60 text-[9px] font-bold uppercase tracking-widest hover:text-white transition-colors">RETURN TO SHELF</button>
                                                    </div>
                                                )}
                                                <div className="absolute inset-0 pointer-events-none opacity-[0.05] mix-blend-overlay bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
                                            </div>
                                        </div>
                                    </div>
                                );
                            })
                        ) : (
                            <div className="h-64 flex flex-col items-center justify-center text-center space-y-4">
                                <Search className="w-12 h-12 text-third/10" />
                                <div className="space-y-1">
                                    <p className="text-xl font-medium text-third/60 tracking-tight">Archives not found</p>
                                    <button onClick={() => { setSearchTerm(""); setSelectedCategory("All"); }} className="text-[10px] font-black text-[#991C21] uppercase tracking-widest hover:underline">Clear all filters</button>
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                {/* Footer Hints */}
                <div className="mt-20 flex flex-col md:flex-row items-center justify-between border-t border-black/5 pt-8 gap-6 px-4">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full border border-black/10 flex items-center justify-center">
                            <BookOpen className="w-3.5 h-3.5 text-third/40" />
                        </div>
                        <p className="text-[11px] font-bold text-third/40 uppercase tracking-widest">Select a volume to reveal the implementation strategy.</p>
                    </div>
                    <button className="flex items-center gap-2 text-[10px] font-black text-third uppercase tracking-[0.3em] hover:text-[#991C21] transition-colors">VIEW ALL REPOS <ArrowUpRight className="w-3 h-3" /></button>
                </div>
            </div>

            {/* Background decorative elements */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#991C21]/[0.02] rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2" />
        </section>
    );
};

export default CaseStudyHero;
