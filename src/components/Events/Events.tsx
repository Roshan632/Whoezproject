"use client";

import React from "react";

const Events = ({ isDarkMode }: { isDarkMode: boolean }) => {
    return (
        <div className="flex-1 flex flex-col items-center justify-center p-8 md:p-16 max-w-7xl mx-auto w-full min-h-[60vh]">
            <div className={`p-12 rounded-[2.5rem] border transition-all duration-500 text-center max-w-2xl ${isDarkMode ? "bg-white/5 border-white/10" : "bg-white border-black/5 shadow-xl shadow-black/5"}`}>
                <h1 className={`text-4xl font-black tracking-tight leading-tight mb-6 ${isDarkMode ? "text-white" : "text-third"}`}>
                    Whoez Group Events
                </h1>
                <p className={`text-sm font-medium leading-relaxed mb-8 ${isDarkMode ? "text-white/40" : "text-third/40"}`}>
                    We host and participate in various tech conferences, workshops, and webinars worldwide. Our upcoming events calendar will be live shortly.
                </p>
                <div className={`inline-flex items-center gap-2 px-6 py-3 rounded-full border text-[10px] font-black uppercase tracking-widest ${isDarkMode ? "bg-white/5 border-white/10 text-white" : "bg-black/[0.02] border-black/10 text-third"}`}>
                    <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                    Events Calendar Coming Soon
                </div>
            </div>
        </div>
    );
};

export default Events;
