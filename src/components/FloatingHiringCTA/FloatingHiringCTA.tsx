"use client";

import React, { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";

import Link from "next/link";

interface FloatingHiringCTAProps {
    setActiveTab: (tab: string) => void;
    isDarkMode: boolean;
}

const FloatingHiringCTA: React.FC<FloatingHiringCTAProps> = ({ setActiveTab, isDarkMode }) => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const footerContainer = document.getElementById("footer-container");

        let observer: IntersectionObserver;

        const options = {
            threshold: 0,
            rootMargin: "0px"
        };

        const callback = (entries: IntersectionObserverEntry[]) => {
            entries.forEach(entry => {
                if (entry.target.id === "footer-container") {
                    setIsVisible(entry.isIntersecting);
                }
            });
        };

        observer = new IntersectionObserver(callback, options);

        if (footerContainer) observer.observe(footerContainer);

        return () => {
            if (observer) {
                observer.disconnect();
            }
        };
    }, []);

    const shouldShow = isVisible;

    return (
        <div
            className={`fixed bottom-24 md:bottom-8 left-1/2 -translate-x-1/2 z-[100] transition-all duration-500 ease-in-out font-sans ${shouldShow ? "translate-y-0 opacity-100 scale-100" : "translate-y-20 opacity-0 scale-95 pointer-events-none"
                }`}
        >
            <div className={`flex items-center gap-4 py-1.5 px-3 md:px-4 rounded-xl md:rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] border transition-colors ${isDarkMode
                ? "bg-[#111] border-white/10"
                : "bg-white border-black/5"
                }`}>
                <span className={`text-[11px] md:text-[11px] font-bold whitespace-nowrap px-2 md:px-4 uppercase tracking-tight ${isDarkMode ? "text-white" : "text-[#0a0a0a]"
                    }`}>
                    Hiring are open
                </span>

                <Link
                    href="/hr"
                    className="group flex items-center gap-2 md:gap-3 bg-primary text-white px-3 py-1 md:px-4 md:py-1 rounded-lg md:rounded-xl font-black uppercase text-[10px] tracking-widest transition-all hover:bg-primary/90 hover:scale-[1.02] active:scale-95 shadow-md shadow-primary/20"
                >
                    <span className="whitespace-nowrap">Apply Now</span>
                    <div className="bg-white rounded p-0.5 text-primary group-hover:translate-x-0.5 transition-transform flex items-center justify-center">
                        <ArrowRight className="w-2.5 h-2.5 md:w-3 md:h-3 stroke-[3]" />
                    </div>
                </Link>
            </div>
        </div>
    );
};

export default FloatingHiringCTA;
