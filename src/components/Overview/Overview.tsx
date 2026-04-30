"use client";

import React from "react";
import { TrendingUp, TrendingDown } from "lucide-react";

const Overview = ({ isDarkMode }: { isDarkMode: boolean }) => {
    const [activeTab, setActiveTab] = React.useState<"STRUCTURE" | "POSITION" | "ACTIVATE" | "OPTIMIZE">("STRUCTURE");

    const roadmapData = {
        STRUCTURE: {
            value: 80,
            label: "1\uFE0F\u20E3 STRUCTURE",
            fullLabel: "1\uFE0F\u20E3 STRUCTURE — DEFINE THE FOUNDATION",
            desc: "Structure means building what everything else stands on. Before you market or scale you need the right groundwork in place.\n\nWhat this includes\n- Legal foundation and contracts\n- Business systems and operating setup\n- Clear offer definition and delivery process\n\nResult\nA solid base your business can grow on.",
            color: "text-primary"
        },
        POSITION: {
            value: 40,
            label: "2\uFE0F\u20E3 POSITION",
            fullLabel: "2\uFE0F\u20E3 POSITION — BUILD YOUR DIGITAL PRESENCE",
            desc: "Position means making sure your business is seen clearly and credibly online. Your website and messaging must reflect the quality you actually deliver.\n\nWhat this includes\n- Website design and development\n- Brand messaging and clarity\n- Digital profile and first impression optimization\n\nResult\nA presence that earns trust before the first conversation.",
            color: "text-primary"
        },
        ACTIVATE: {
            value: 60,
            label: "3\uFE0F\u20E3 ACTIVATE",
            fullLabel: "3\uFE0F\u20E3 ACTIVATE — LAUNCH YOUR VISIBILITY",
            desc: "Activation means turning your foundation and presence into real market attention. The right people need to find you consistently.\n\nWhat this includes\n- Marketing campaigns and content strategy\n- Outreach and lead generation\n- Visibility across the right channels\n\nResult\nMore demand more reach more qualified conversations.",
            color: "text-green-500"
        },
        OPTIMIZE: {
            value: 100,
            label: "4\uFE0F\u20E3 OPTIMIZE",
            fullLabel: "4\uFE0F\u20E3 OPTIMIZE — MEASURE AND REFINE",
            desc: "Optimization means using real data to get better over time. Growth without review leads to waste. We help you track what matters and fix what is not working.\n\nWhat this includes\n- Performance tracking and analytics\n- Continuous improvement of campaigns and systems\n- Refinement of messaging and conversions\n\nResult\nSteady compounding growth without guesswork.",
            color: "text-orange-500"
        }
    };

    const activeItem = roadmapData[activeTab];

    const radius = 70;
    const strokeWidth = 10;
    const circumference = 2 * Math.PI * radius;

    return (
        <div className={`flex flex-col lg:flex-row gap-6 p-4 md:pt-4 md:pb-4 md:px-8 transition-colors duration-500 text-third`}>
            {/* Left Column: Whoez Group - Working Hands On Earning Zones */}
            <div className={`flex-[2] rounded-2xl border shadow-sm p-6 md:pt-6 md:pb-6 md:px-10 flex flex-col gap-8 transition-colors duration-500 bg-white border-third/5`}>
                <div className="space-y-6">
                    <div className="space-y-6 max-w-4xl font-medium">

                        <p className={`text-sm md:text-base leading-relaxed transition-colors duration-500 text-third/80 font-bold uppercase`}>
                            Your Business&apos;s Digital Presence Should Represent the Excellence You Deliver.
                        </p>
                        <p className={`text-base md:text-xl leading-snug transition-colors duration-500 text-third font-black`}>
                            <span className="block">The problem isn&apos;t what you deliver.</span>
                            <span className="block">It&apos;s how your business is represented Online.</span>
                        </p>
                        <p className={`text-sm md:text-base leading-relaxed transition-colors duration-500 text-third/80 font-bold`}>
                            Whoez Group exists for one reason: to make sure this never happens to you.
                        </p>
                        <p className={`text-sm md:text-base leading-relaxed transition-colors duration-500 text-third/80`}>
                            <span className="block">We are not a service provider. We are your <span className={`font-bold border-b-[3px] transition-colors duration-500 text-third border-primary/20`}>digital infrastructure partner</span>.</span>
                            <span className="block mt-1">The team that eliminates digital obstacle standing between your vision and the market you are meant to own.</span>
                        </p>
                        <p className={`text-sm md:text-base leading-relaxed transition-colors duration-500 text-third/80 font-semibold`}>
                            You drive the performance, We ensure it is positioned for long&#8209;term stability.
                        </p>
                        <p className={`text-sm md:text-base leading-relaxed transition-colors duration-500 text-third font-black uppercase text-primary`}>
                            <span className="block">This is not a vendor relationship.</span>
                            <span className="block">This is your unfair advantage.</span>
                        </p>
                    </div>
                </div>

                {/* Logos & Signatures (Code implementation for better flexibility and adding Anjil Regmi) */}
                <div className={`pt-8 border-t transition-colors duration-500 border-third/5`}>
                    <img
                        src="/overview_branding.png"
                        alt="Whoez Group Branding"
                        className="w-full h-auto object-contain opacity-90"
                    />
                </div>

                {/* Stat Grid */}
                <div className="grid grid-cols-2 md:grid-cols-3 gap-y-6 gap-x-6">
                    <StatItem label="Reach" value="8.8k" trend="+7.5%" trendType="up" isDarkMode={isDarkMode} />
                    <StatItem label="Expansion" value="18.2k" trend="+7.2%" trendType="up" isDarkMode={isDarkMode} />
                    <StatItem label="Dominance" value="46.2%" trend="-0.2%" trendType="down" isDarkMode={isDarkMode} />
                    <StatItem label="Loyalty" value="4m 24s" trend="+10.8%" trendType="up" isDarkMode={isDarkMode} />
                    <StatItem label="Control" value="85.4%" trend="+5.2%" trendType="up" isDarkMode={isDarkMode} />
                    <StatItem label="Moat" value="$25k" trend="+12.5%" trendType="up" isDarkMode={isDarkMode} />
                </div>
            </div>

            {/* Right Column: Excellence Roadmap */}
            <div className={`flex-[1.2] rounded-2xl border shadow-sm overflow-hidden flex flex-col transition-colors duration-500 bg-white border-third/5`}>
                <div className={`p-6 border-b flex items-center justify-between transition-colors duration-500 border-third/5`}>
                    <h3 className={`font-bold transition-colors duration-500 text-third`}>Excellence Roadmap</h3>
                </div>

                <div className="p-6 space-y-8">
                    <div className="flex flex-col items-center gap-6">
                        {/* Single Radial Progress */}
                        <div className="relative w-44 h-44 flex items-center justify-center">
                            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 160 160">
                                {/* Track */}
                                <circle
                                    cx="80"
                                    cy="80"
                                    r={radius}
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth={strokeWidth}
                                    className="text-third/5"
                                />
                                {/* Progress Arc */}
                                <circle
                                    cx="80"
                                    cy="80"
                                    r={radius}
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth={strokeWidth}
                                    strokeDasharray={circumference}
                                    strokeDashoffset={circumference - (circumference * activeItem.value) / 100}
                                    strokeLinecap="round"
                                    className="text-primary transition-all duration-700 ease-out"
                                    style={{
                                        filter: 'drop-shadow(0 0 8px rgba(153, 28, 33, 0.25))'
                                    }}
                                />
                            </svg>

                            <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
                                <span className="text-[10px] font-black uppercase tracking-widest text-third/40 leading-none mb-1">Status</span>
                                <div className="flex items-start">
                                    <span className="text-3xl font-black text-primary tracking-tighter leading-none">{activeItem.value.toString().padStart(2, '0')}</span>
                                    <span className="text-xs font-bold text-primary ml-0.5 mt-0.5">%</span>
                                </div>
                                <span className="text-[8px] font-black text-third/60 uppercase mt-2 px-2 py-0.5 bg-third/5 rounded tracking-tighter shadow-sm">{activeItem.label}</span>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-2.5 w-full">
                            {(Object.keys(roadmapData) as Array<keyof typeof roadmapData>).map((key) => (
                                <RoadmapStat
                                    key={key}
                                    label={roadmapData[key].label}
                                    value={`${roadmapData[key].value}%`}
                                    isActive={activeTab === key}
                                    onClick={() => setActiveTab(key)}
                                    isDarkMode={isDarkMode}
                                />
                            ))}
                        </div>
                    </div>

                    <div className={`space-y-4 pt-6 border-t transition-colors duration-500 border-third/5 min-h-[80px]`}>
                        <RoadmapDetail
                            title={activeItem.fullLabel}
                            description={activeItem.desc}
                            isActive={true}
                            isDarkMode={isDarkMode}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};

const StatItem = ({ label, value, trend, trendType, isDarkMode }: { label: string, value: string, trend: string, trendType: "up" | "down", isDarkMode: boolean }) => (
    <div className="space-y-1">
        <p className={`text-[10px] uppercase font-bold tracking-wider font-sans transition-colors duration-500 text-third`}>{label}</p>
        <div className="flex items-baseline gap-2">
            <span className={`text-2xl font-black tracking-tight transition-colors duration-500 text-third px-1`}>{value}</span>
            <div className={`flex items-center text-[9px] font-bold px-1.5 py-0.5 rounded-full transition-colors duration-500 bg-green-500/10 text-green-600`}>
                {trendType === "up" ? <TrendingUp className="w-2 h-2 mr-1" /> : <TrendingDown className="w-2 h-2 mr-1" />}
                {trend}
            </div>
        </div>
    </div>
);

const RoadmapStat = ({ label, value, isActive, onClick, isDarkMode }: { label: string, value: string, isActive: boolean, onClick: () => void, isDarkMode: boolean }) => (
    <button
        onClick={onClick}
        className={`flex items-center justify-between px-3 cursor-pointer py-2 border rounded-xl transition-all duration-300 w-full group ${isActive
            ? "border-primary bg-primary/[0.04] ring-1 ring-primary/20 scale-[1.02] shadow-sm shadow-primary/5"
            : "border-third/5 bg-white hover:border-third/20 hover:bg-third/[0.01]"
            }`}
    >
        <span className={`text-[8.5px] font-black tracking-tight transition-colors duration-500 ${isActive ? "text-primary" : "text-third/60 group-hover:text-third"}`}>{label}</span>
        <span className={`text-[8.5px] font-black transition-colors duration-500 ${isActive ? "text-primary" : "text-third/40 group-hover:text-third/60"}`}>{value}</span>
    </button>
);

const RoadmapDetail = ({ title, description, isActive, isDarkMode }: { title: string, description: string, isActive: boolean, isDarkMode: boolean }) => (
    <div className={`space-y-4 transition-all duration-500 ${isActive ? "opacity-100 scale-100" : "opacity-30 blur-[0.2px] scale-[0.98] h-0 overflow-hidden pointer-events-none"}`}>
        <h4 className={`text-[15px] font-black tracking-tight uppercase transition-colors duration-500 ${isActive ? "text-primary" : "text-third"}`}>
            {title}
        </h4>
        <div className="space-y-3">
            {description.split('\n\n').map((para, i) => (
                <p key={i} className={`text-[13px] font-medium leading-[1.6] transition-colors duration-500 text-third/70`}>
                    {para}
                </p>
            ))}
        </div>
        {isActive && <div className="h-px w-full bg-primary/20 mt-4" />}
    </div>
);


export default Overview;
