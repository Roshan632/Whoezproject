"use client";

import React, { useState } from "react";
import Footer from "@/components/Footer";
import WhyChooseUs from "@/components/WhyChooseUs";
import Header from "@/components/Header";
import CaseStudyHero from "@/components/CaseStudyHero";
import Overview from "@/components/Overview";
import WhatWeDo from "@/components/WhatWeDo";
import HowWeWork from "@/components/HowWeWork";
import Industry from "@/components/Industry";
import OurDNA from "@/components/OurDNA";
import Contact from "@/components/Contact";
import Careers from "@/components/Careers";
import Partner from "@/components/Partner";
import Legal from "@/components/Legal";
import Blogs from "@/components/Blogs";
import Events from "@/components/Events";
// import TrustBar from "@/components/TrustBar";
import OurJourney from "@/components/OurJourney";
import NewsTicker from "@/components/NewsTicker";
import FloatingHiringCTA from "@/components/FloatingHiringCTA";
import Project from "@/components/Project";

export default function Home() {
  const [activeTab, setActiveTab] = useState("Overview");
  const [isDarkMode, setIsDarkMode] = useState(false);

  const toggleTheme = () => setIsDarkMode(!isDarkMode);

  return (
    <div className={`min-h-screen p-1 font-sans selection:bg-primary selection:text-white transition-colors duration-500 ${isDarkMode ? "dark bg-black" : "bg-third"}`}>
      {/* Main Stylized Screen Container */}
      <div className={`w-full h-full min-h-[98vh] rounded-[1rem] md:rounded-[1.5rem] border overflow-hidden flex flex-col relative shadow-2xl transition-colors duration-500 ${isDarkMode
        ? "bg-black border-white/10"
        : "bg-white border-black/5"
        }`}>

        <Header activeTab={activeTab} setActiveTab={setActiveTab} isDarkMode={isDarkMode} toggleTheme={toggleTheme} />

        <main className="flex-1 flex flex-col overflow-y-auto overflow-x-hidden pb-20 md:pb-0">
          {/* ... (existing content logic) ... */}
          {activeTab === "Contact" && <Contact isDarkMode={isDarkMode} />}

          {activeTab === "Careers" && <Careers isDarkMode={isDarkMode} />}
          {activeTab === "Become A Partner" && <Partner isDarkMode={isDarkMode} setActiveTab={setActiveTab} />}
          {activeTab === "Policies" && <Legal isDarkMode={isDarkMode} />}
          {activeTab === "Blogs & News" && <Blogs isDarkMode={isDarkMode} />}
          {activeTab === "Events" && <Events isDarkMode={isDarkMode} />}

          {activeTab === "Our DNA" && <OurDNA isDarkMode={isDarkMode} />}

          {activeTab === "Overview" && <Overview isDarkMode={isDarkMode} />}

          {activeTab === "What We Do" && <WhatWeDo isDarkMode={isDarkMode} />}

          {activeTab === "How We Work" && <HowWeWork isDarkMode={isDarkMode} />}

          {activeTab === "Industry" && <Industry isDarkMode={isDarkMode} />}

          {activeTab === "Project" && <Project isDarkMode={isDarkMode} />}
          {activeTab === "Case Study" && <CaseStudyHero isDarkMode={isDarkMode} />}

          {/* Trust bar — Overview only, above footer */}
          {activeTab === "Overview" && <OurJourney isDarkMode={isDarkMode} />}

          {/* <NewsTicker activeTab={activeTab} isDarkMode={isDarkMode} /> */}

          {/* Integrated Footer */}
          <div id="footer-container" className="w-full relative shrink-0">
            <Footer isDarkMode={isDarkMode} setActiveTab={setActiveTab} />
          </div>
        </main>

        <FloatingHiringCTA setActiveTab={setActiveTab} isDarkMode={isDarkMode} />
      </div>
    </div>
  );
}
