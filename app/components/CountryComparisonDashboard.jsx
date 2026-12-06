"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Globe2, ArrowRightLeft, Cpu, GraduationCap, TrendingUp, Award, BarChart3, Users, Zap, CheckCircle2 } from "lucide-react";

// Country Comparison Dataset (Robotics, STEM Education, AI & Automation Index)
const COUNTRY_DATA = [
  {
    code: "IN",
    name: "India",
    flag: "🇮🇳",
    stemGraduatesPerYear: "2.5M+",
    stemGradRank: "#1 Worldwide",
    robotDensity: "7 robots / 10k workers",
    robotDensityVal: 7,
    aiReadinessScore: 78,
    stemCurriculumAdoption: "74% (ATL Labs Surge)",
    annualGovRndSpend: "$17.2 Billion",
    strengths: ["World's largest STEM talent pipeline", "Booming Atal Tinkering Labs (ATL) in schools", "Rapid low-cost hardware prototyping & IoT hubs"],
    kiteInitiative: "KITE Robotics kits bridge school classrooms directly to IIT-level embedded systems & ROS robotics."
  },
  {
    code: "US",
    name: "United States",
    flag: "🇺🇸",
    stemGraduatesPerYear: "568K",
    stemGradRank: "#3 Worldwide",
    robotDensity: "285 robots / 10k workers",
    robotDensityVal: 285,
    aiReadinessScore: 94,
    stemCurriculumAdoption: "88% (K-12 Robotics standard)",
    annualGovRndSpend: "$165 Billion",
    strengths: ["Pioneering Humanoid & Autonomous software (Figure, Boston Dynamics)", "Venture capital backing for AI hardware", "Top global universities (MIT, Stanford, CMU)"],
    kiteInitiative: "Global curriculum alignment with US FIRST Robotics & ROS 2 standards."
  },
  {
    code: "JP",
    name: "Japan",
    flag: "🇯🇵",
    stemGraduatesPerYear: "165K",
    stemGradRank: "#8 Worldwide",
    robotDensity: "419 robots / 10k workers",
    robotDensityVal: 419,
    aiReadinessScore: 86,
    stemCurriculumAdoption: "92% (Coding mandatory in primary)",
    annualGovRndSpend: "$38 Billion",
    strengths: ["World leaders in precision industrial actuators (Fanuc, Yaskawa)", "Unmatched precision mechanical engineering", "Service & eldercare robotics adoption"],
    kiteInitiative: "Precision harmonic drives & motor control curriculum inspired by Japanese robotics automation."
  },
  {
    code: "DE",
    name: "Germany",
    flag: "🇩🇪",
    stemGraduatesPerYear: "195K",
    stemGradRank: "#6 Worldwide",
    robotDensity: "415 robots / 10k workers",
    robotDensityVal: 415,
    aiReadinessScore: 84,
    stemCurriculumAdoption: "89% (Dual vocational system)",
    annualGovRndSpend: "$44 Billion",
    strengths: ["Industry 4.0 automation birthplace (KUKA, Siemens)", "World-class mechatronics dual-education system", "High automotive manufacturing robot density"],
    kiteInitiative: "Hands-on Industry 4.0 PLC and sensor fusion modules in KITE advanced packs."
  },
  {
    code: "KR",
    name: "South Korea",
    flag: "🇰🇷",
    stemGraduatesPerYear: "148K",
    stemGradRank: "#9 Worldwide",
    robotDensity: "1,012 robots / 10k workers",
    robotDensityVal: 1012,
    aiReadinessScore: 89,
    stemCurriculumAdoption: "95% (National Smart Education)",
    annualGovRndSpend: "$29 Billion",
    strengths: ["#1 Highest Robot Density in the world (1,012 / 10k)", "National semiconductor & microelectronics supremacy", "Mandatory AI & robotics literacy from elementary grades"],
    kiteInitiative: "High-density micro-controller curriculum for rapid smart-automation learning."
  },
  {
    code: "CN",
    name: "China",
    flag: "🇨🇳",
    stemGraduatesPerYear: "4.7M+",
    stemGradRank: "High Volume Leader",
    robotDensity: "470 robots / 10k workers",
    robotDensityVal: 470,
    aiReadinessScore: 91,
    stemCurriculumAdoption: "86% (Mandatory AI textbooks in high school)",
    annualGovRndSpend: "$140 Billion",
    strengths: ["Largest annual industrial robot installations (over 50% of world demand)", "Unmatched electronics supply chain agility", "Massive national robotics innovation clusters"],
    kiteInitiative: "Affordable PCB & modular component designs ensuring accessible learning."
  }
];

export default function CountryComparisonDashboard() {
  const [countryA, setCountryA] = useState("IN");
  const [countryB, setCountryB] = useState("US");

  const dataA = COUNTRY_DATA.find((c) => c.code === countryA) || COUNTRY_DATA[0];
  const dataB = COUNTRY_DATA.find((c) => c.code === countryB) || COUNTRY_DATA[1];

  const handleSwap = () => {
    const temp = countryA;
    setCountryA(countryB);
    setCountryB(temp);
  };

  // Comparative metrics
  const maxDensity = 1012; // South Korea max
  const aDensityPct = Math.round((dataA.robotDensityVal / maxDensity) * 100);
  const bDensityPct = Math.round((dataB.robotDensityVal / maxDensity) * 100);

  return (
    <div className="rounded-3xl border p-5 sm:p-6 backdrop-blur-xl mb-2 relative overflow-hidden"
         style={{ backgroundColor: "var(--card-bg)", borderColor: "var(--card-border)", boxShadow: "var(--card-shadow)" }}>
      
      {/* Decorative background glows */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-br from-orange-500/10 via-emerald-500/10 to-transparent blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-gradient-to-tr from-cyan-500/10 via-purple-500/10 to-transparent blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4 border-b pb-6" style={{ borderColor: "var(--card-border)" }}>
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-mono font-bold uppercase tracking-wider mb-2"
               style={{ backgroundColor: "rgba(255, 122, 0, 0.1)", color: "var(--primary-accent)", border: "1px solid rgba(255, 122, 0, 0.25)" }}>
            <Globe2 size={13} /> Global Robotics & STEM Intelligence Dashboard
          </div>
          <h3 className="text-2xl sm:text-3xl font-black tracking-tight" style={{ color: "var(--text-primary)" }}>
            Cross-Country Robotics & STEM Benchmark
          </h3>
          <p className="text-xs sm:text-sm font-light mt-1" style={{ color: "var(--text-secondary)" }}>
            Select any two nations to compare annual STEM graduates, robot density per 10k manufacturing workers, AI readiness, and educational initiatives.
          </p>
        </div>

        {/* Quick Country Dropdown Selectors */}
        <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
          <select
            value={countryA}
            onChange={(e) => setCountryA(e.target.value)}
            className="px-4 py-2.5 rounded-xl text-xs font-bold border focus:outline-none transition cursor-pointer shadow-sm"
            style={{ backgroundColor: "var(--surface)", borderColor: "var(--card-border)", color: "var(--text-primary)" }}
          >
            {COUNTRY_DATA.map((c) => (
              <option key={c.code} value={c.code} disabled={c.code === countryB}>
                {c.flag} {c.name}
              </option>
            ))}
          </select>

          <button
            onClick={handleSwap}
            title="Swap countries"
            className="w-9 h-9 rounded-xl border flex items-center justify-center hover:scale-110 active:scale-95 transition cursor-pointer shadow-sm"
            style={{ backgroundColor: "var(--card-bg)", borderColor: "var(--card-border)", color: "var(--text-secondary)" }}
          >
            <ArrowRightLeft size={14} />
          </button>

          <select
            value={countryB}
            onChange={(e) => setCountryB(e.target.value)}
            className="px-4 py-2.5 rounded-xl text-xs font-bold border focus:outline-none transition cursor-pointer shadow-sm"
            style={{ backgroundColor: "var(--surface)", borderColor: "var(--card-border)", color: "var(--text-primary)" }}
          >
            {COUNTRY_DATA.map((c) => (
              <option key={c.code} value={c.code} disabled={c.code === countryA}>
                {c.flag} {c.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Comparative Cards Section */}
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
        
        {/* Country A Card */}
        <div className="p-6 rounded-2xl border transition-all duration-300 relative overflow-hidden space-y-6"
             style={{ backgroundColor: "rgba(255, 122, 0, 0.03)", borderColor: "rgba(255, 122, 0, 0.3)" }}>
          <div className="flex items-center justify-between border-b pb-4" style={{ borderColor: "var(--card-border)" }}>
            <div className="flex items-center gap-3">
              <span className="text-4xl">{dataA.flag}</span>
              <div>
                <h4 className="text-xl font-black" style={{ color: "var(--text-primary)" }}>{dataA.name}</h4>
                <span className="text-xs font-mono text-orange-400 font-bold">{dataA.stemGradRank}</span>
              </div>
            </div>
            <div className="text-right">
              <div className="text-xs uppercase font-mono text-gray-400">AI Readiness</div>
              <div className="text-lg font-black text-orange-400">{dataA.aiReadinessScore} / 100</div>
            </div>
          </div>

          {/* Metric Stats */}
          <div className="grid grid-cols-2 gap-4">
            <div className="p-3.5 rounded-xl bg-black/20 border border-white/5 space-y-1">
              <div className="flex items-center gap-1.5 text-xs text-gray-400 font-mono">
                <GraduationCap size={14} className="text-orange-400" /> Annual STEM Grads
              </div>
              <div className="text-lg font-black text-white">{dataA.stemGraduatesPerYear}</div>
            </div>

            <div className="p-3.5 rounded-xl bg-black/20 border border-white/5 space-y-1">
              <div className="flex items-center gap-1.5 text-xs text-gray-400 font-mono">
                <Cpu size={14} className="text-emerald-400" /> Robot Density
              </div>
              <div className="text-lg font-black text-white">{dataA.robotDensity}</div>
            </div>
          </div>

          {/* Density Bar */}
          <div>
            <div className="flex justify-between text-xs font-mono mb-1.5">
              <span style={{ color: "var(--text-secondary)" }}>Industrial Robot Density Index</span>
              <span className="font-bold text-orange-400">{dataA.robotDensityVal} / 1,000 workers</span>
            </div>
            <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${Math.max(4, aDensityPct)}%` }}
                transition={{ duration: 0.8 }}
                className="h-full rounded-full bg-gradient-to-r from-orange-500 to-amber-400"
              />
            </div>
          </div>

          {/* Core Strengths */}
          <div className="space-y-2">
            <span className="text-xs font-mono uppercase tracking-wider font-bold" style={{ color: "var(--text-primary)" }}>
              National Robotics Strengths:
            </span>
            <ul className="space-y-1.5 text-xs" style={{ color: "var(--text-secondary)" }}>
              {dataA.strengths.map((s, i) => (
                <li key={i} className="flex items-start gap-2">
                  <CheckCircle2 size={13} className="text-orange-400 shrink-0 mt-0.5" />
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* KITE Impact */}
          <div className="p-3 rounded-xl border border-orange-500/20 bg-orange-500/5 text-xs leading-relaxed" style={{ color: "var(--text-secondary)" }}>
            <strong className="text-orange-400 font-bold block mb-0.5">KITE Robotics Alignment:</strong>
            {dataA.kiteInitiative}
          </div>
        </div>

        {/* Country B Card */}
        <div className="p-6 rounded-2xl border transition-all duration-300 relative overflow-hidden space-y-6"
             style={{ backgroundColor: "rgba(34, 197, 94, 0.03)", borderColor: "rgba(34, 197, 94, 0.3)" }}>
          <div className="flex items-center justify-between border-b pb-4" style={{ borderColor: "var(--card-border)" }}>
            <div className="flex items-center gap-3">
              <span className="text-4xl">{dataB.flag}</span>
              <div>
                <h4 className="text-xl font-black" style={{ color: "var(--text-primary)" }}>{dataB.name}</h4>
                <span className="text-xs font-mono text-emerald-400 font-bold">{dataB.stemGradRank}</span>
              </div>
            </div>
            <div className="text-right">
              <div className="text-xs uppercase font-mono text-gray-400">AI Readiness</div>
              <div className="text-lg font-black text-emerald-400">{dataB.aiReadinessScore} / 100</div>
            </div>
          </div>

          {/* Metric Stats */}
          <div className="grid grid-cols-2 gap-4">
            <div className="p-3.5 rounded-xl bg-black/20 border border-white/5 space-y-1">
              <div className="flex items-center gap-1.5 text-xs text-gray-400 font-mono">
                <GraduationCap size={14} className="text-emerald-400" /> Annual STEM Grads
              </div>
              <div className="text-lg font-black text-white">{dataB.stemGraduatesPerYear}</div>
            </div>

            <div className="p-3.5 rounded-xl bg-black/20 border border-white/5 space-y-1">
              <div className="flex items-center gap-1.5 text-xs text-gray-400 font-mono">
                <Cpu size={14} className="text-cyan-400" /> Robot Density
              </div>
              <div className="text-lg font-black text-white">{dataB.robotDensity}</div>
            </div>
          </div>

          {/* Density Bar */}
          <div>
            <div className="flex justify-between text-xs font-mono mb-1.5">
              <span style={{ color: "var(--text-secondary)" }}>Industrial Robot Density Index</span>
              <span className="font-bold text-emerald-400">{dataB.robotDensityVal} / 1,000 workers</span>
            </div>
            <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${Math.max(4, bDensityPct)}%` }}
                transition={{ duration: 0.8 }}
                className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-cyan-400"
              />
            </div>
          </div>

          {/* Core Strengths */}
          <div className="space-y-2">
            <span className="text-xs font-mono uppercase tracking-wider font-bold" style={{ color: "var(--text-primary)" }}>
              National Robotics Strengths:
            </span>
            <ul className="space-y-1.5 text-xs" style={{ color: "var(--text-secondary)" }}>
              {dataB.strengths.map((s, i) => (
                <li key={i} className="flex items-start gap-2">
                  <CheckCircle2 size={13} className="text-emerald-400 shrink-0 mt-0.5" />
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* KITE Impact */}
          <div className="p-3 rounded-xl border border-emerald-500/20 bg-emerald-500/5 text-xs leading-relaxed" style={{ color: "var(--text-secondary)" }}>
            <strong className="text-emerald-400 font-bold block mb-0.5">KITE Robotics Alignment:</strong>
            {dataB.kiteInitiative}
          </div>
        </div>

      </div>

      {/* Summary Comparison Insight Callout */}
      <div className="mt-6 pt-5 border-t flex flex-wrap items-center justify-between gap-3 text-xs font-mono" style={{ borderColor: "var(--card-border)", color: "var(--text-secondary)" }}>
        <div className="flex items-center gap-2">
          <Zap size={14} className="text-yellow-400" />
          <span>
            <strong>Takeaway:</strong> While {dataB.name} leads with {dataB.robotDensityVal} robots/10k workers, {dataA.name} produces {dataA.stemGraduatesPerYear} STEM innovators annually to power future automation.
          </span>
        </div>
        <span className="text-orange-400 font-bold">Source: IFR Global Robotics & UNESCO STEM Census</span>
      </div>

    </div>
  );
}

