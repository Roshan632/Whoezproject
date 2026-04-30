"use client";

import React from "react";

const Stars = () => (
    <span className="text-yellow-400 text-[10px] tracking-tight leading-none">★★★★★</span>
);

const partners = [
    {
        name: "Framer",
        label: "Professional Partner",
        nameColor: "#ffffff",
        hasStars: false,
        icon: (
            <svg viewBox="0 0 24 24" width="16" height="16" fill="#0099FF">
                <path d="M4 0h16v8h-8zM4 8h8l8 8H4zM4 16h8v8z" />
            </svg>
        ),
    },
    {
        name: "Webflow",
        label: "Professional Partner",
        nameColor: "#ffffff",
        hasStars: false,
        icon: (
            <svg viewBox="0 0 24 24" width="16" height="16" fill="#4353FF">
                <path d="M17.82 7.243c-1.574 2.275-2.36 3.558-3.457 5.19.003-2.547.116-3.817 2.265-5.19H12.17C9.484 9.568 9.34 11.63 9.396 16.757L7.62 14.042l-1.38 2.27L9.614 20 12 16.546c0-.002-.002-.004-.002-.006 2.127-3.158 3.558-5.275 5.82-7.252V7.243z" />
            </svg>
        ),
    },
    {
        name: "Béhance",
        label: "Top Team On Behance",
        nameColor: "#0057FF",
        hasStars: false,
        icon: null,
    },
    {
        name: "dribbble",
        label: "Top Team On Dribbble",
        nameColor: "#EA4C89",
        hasStars: false,
        icon: null,
        italic: true,
    },
    {
        name: "Clutch",
        label: "Reviewed On",
        nameColor: "#ffffff",
        hasStars: true,
        icon: (
            <svg viewBox="0 0 24 24" width="16" height="16" fill="#E5272F">
                <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm-.032 5.4c1.614 0 3.106.588 4.255 1.556L14.66 8.52a3.816 3.816 0 0 0-2.692-1.054A3.827 3.827 0 0 0 8.14 11.29a3.827 3.827 0 0 0 3.828 3.826c1.297 0 2.445-.646 3.13-1.63l1.563 1.563A6.002 6.002 0 0 1 11.968 17.4a6.001 6.001 0 0 1-6-6 6.001 6.001 0 0 1 6-6z" />
            </svg>
        ),
    },
    {
        name: "Google",
        label: "Reviewed On",
        nameColor: null, // special multicolor
        hasStars: true,
        icon: (
            <svg viewBox="0 0 24 24" width="16" height="16">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
            </svg>
        ),
    },
];

// Special Google colored text
const GoogleName = () => (
    <span className="text-sm font-black tracking-tight">
        <span style={{ color: "#4285F4" }}>G</span>
        <span style={{ color: "#EA4335" }}>o</span>
        <span style={{ color: "#FBBC05" }}>o</span>
        <span style={{ color: "#4285F4" }}>g</span>
        <span style={{ color: "#34A853" }}>l</span>
        <span style={{ color: "#EA4335" }}>e</span>
    </span>
);

const TrustBar = () => {
    return (
        <section className="w-full bg-white border-t border-black/8">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 divide-x divide-black/8">
                {partners.map((partner) => (
                    <div
                        key={partner.name}
                        className="flex flex-col gap-1.5 px-6 py-5 justify-center"
                    >
                        {/* Logo + Name row */}
                        <div className="flex items-center gap-2">
                            {partner.icon && (
                                <span className="flex-shrink-0">{partner.icon}</span>
                            )}
                            {partner.nameColor === null ? (
                                <GoogleName />
                            ) : (
                                <span
                                    className={`text-sm font-black tracking-tight ${partner.italic ? "font-serif italic" : "text-third"}`}
                                    style={{ color: partner.nameColor === "#ffffff" ? undefined : partner.nameColor }}
                                >
                                    {partner.name}
                                </span>
                            )}
                        </div>

                        {/* Label row */}
                        <div className="flex items-center gap-1.5">
                            <span className="text-[10px] text-third font-medium leading-none">
                                {partner.label}
                            </span>
                            {partner.hasStars && <Stars />}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default TrustBar;
