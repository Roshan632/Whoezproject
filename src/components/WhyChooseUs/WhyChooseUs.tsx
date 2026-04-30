"use client";

import React from "react";
import { MoveRight } from "lucide-react";

const WhyChooseUs = ({ isDarkMode }: { isDarkMode: boolean }) => {
    const letters = ["W", "H", "O", "E", "Z"];

    return (
        <section className={`w-full min-h-[60vh] grid grid-cols-1 md:grid-cols-3 border-t transition-colors duration-500 bg-white border-third/10`}>
            {/* Left Column: Title and Values */}
            <div className={`flex flex-col justify-between p-6 md:p-8 border-r transition-colors duration-500 border-third/5`}>
                <div>
                    <h2 className="text-3xl md:text-4xl font-black text-primary leading-[1.1] mb-2 uppercase tracking-tight">
                        Why Choose <br /> Whoez
                    </h2>
                    <div className="flex items-center gap-2 mt-2">
                        <div className="w-1.5 h-1.5 bg-primary" />
                        <span className={`text-[10px] font-bold uppercase tracking-wider transition-colors duration-500 text-third/80`}>Our values</span>
                    </div>
                </div>

                <div className="mt-8 md:mt-0">
                    <p className={`text-[11px] leading-relaxed mb-6 max-w-xs transition-colors duration-500 text-third/60`}>
                        Because we don't just create: we support, we advise, and we give meaning. A lot of meaning.
                    </p>
                    <button className="group flex items-center bg-primary text-white rounded-md overflow-hidden transition-transform active:scale-95 scale-90 origin-left">
                        <span className="px-5 py-2 font-bold uppercase tracking-widest text-[10px]">Contact</span>
                        <div className="bg-primary/90 p-2.5 flex items-center justify-center border-l border-white/10 group-hover:bg-primary transition-colors">
                            <MoveRight className="w-4 h-4" />
                        </div>
                    </button>
                </div>
            </div>

            {/* Middle Column: Vertical Letters */}
            <div className={`flex flex-col items-center justify-center p-6 md:p-8 border-r transition-colors duration-500 bg-white border-third/5`}>
                <div className="flex flex-col gap-4">
                    {letters.map((letter, index) => (
                        <span
                            key={index}
                            className={`text-5xl md:text-7xl font-black italic select-none transition-all duration-500 ${index === 0
                                ? "text-third drop-shadow-[3px_3px_0px_rgba(0,0,0,0.05)] dark:drop-shadow-[3px_3px_0px_rgba(255,255,255,0.05)]"
                                : "text-transparent"
                                }`}
                            style={{
                                WebkitTextStroke: isDarkMode ? "1px rgba(255,255,255,0.05)" : "1px rgba(0,0,0,0.05)",
                                fontFamily: "var(--font-geist-sans), system-ui"
                            }}
                        >
                            {letter}
                        </span>
                    ))}
                </div>
            </div>

            {/* Right Column: Visual and Meaning */}
            <div className={`flex flex-col justify-between p-6 md:p-8 relative overflow-hidden transition-colors duration-500 bg-white`}>
                <div className={`text-[10px] font-mono absolute top-6 left-6 transition-colors duration-500 text-third/30`}>
                    whoez.svg
                </div>

                <div className="flex-1 flex items-center justify-center py-8">
                    {/* Large stylized 'W' visual */}
                    <div className="relative">
                        <span className={`text-[8rem] md:text-[14rem] font-black leading-none select-none tracking-tighter italic transition-colors duration-500 text-third`}>
                            W
                        </span>
                        <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] blur-3xl rounded-full -z-10 transition-colors duration-500 bg-primary/5`} />
                    </div>
                </div>

                <div>
                    <div className="flex flex-col mb-4">
                        <h3 className={`text-2xl font-black uppercase tracking-tighter transition-colors duration-500 text-third`}>Whoez</h3>
                        <p className={`text-[10px] font-bold uppercase tracking-widest mt-1 transition-colors duration-500 text-third/40`}>
                            Working Hands On Earning Zones
                        </p>
                    </div>
                    <p className={`text-[11px] leading-relaxed max-w-md transition-colors duration-500 text-third/60`}>
                        The creative impulse that brought Whoez to life.
                        Whoez leads the projects, guides the ideas and ensures that
                        each creation is fair, coherent and deeply human.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default WhyChooseUs;
