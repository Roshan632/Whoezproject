"use client";

import React from "react";
import HowWeWork_A from "./HowWeWork_A";
import HowWeWork_B from "./HowWeWork_B";
import HowWeWork_C from "./HowWeWork_C";
import HowWeWork_D from "./HowWeWork_D";

interface HowWeWorkProps {
    isDarkMode?: boolean;
}

const HowWeWork = ({ isDarkMode = true }: HowWeWorkProps) => {
    return (
        <div className={`min-h-screen py-24 px-6 md:px-12 lg:px-24 flex flex-col gap-32 relative overflow-hidden ${isDarkMode ? "bg-[#1a1a1a] text-white" : "bg-white text-third"}`}>

            {/* Background elements (kept from original for aesthetic consistency) */}
            <div className={`absolute top-0 right-0 w-[800px] h-[800px] rounded-full blur-[150px] opacity-10 pointer-events-none -mr-96 -mt-96 ${isDarkMode ? "bg-primary" : "bg-primary/40"}`}></div>
            <div className={`absolute bottom-0 left-0 w-[600px] h-[600px] rounded-full blur-[120px] opacity-10 pointer-events-none -ml-72 -mb-72 ${isDarkMode ? "bg-primary" : "bg-primary/30"}`}></div>

            <div className="max-w-7xl mx-auto w-full flex flex-col gap-32">
                <HowWeWork_A isDarkMode={isDarkMode} />
                <HowWeWork_B isDarkMode={isDarkMode} />
                <HowWeWork_C isDarkMode={isDarkMode} />
                <HowWeWork_D isDarkMode={isDarkMode} />
            </div>
        </div>
    );
};

export default HowWeWork;
