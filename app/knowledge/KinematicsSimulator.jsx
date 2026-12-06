"use client";

import { useState, useEffect, useRef } from "react";

export default function KinematicsSimulator() {
  const [theta1, setTheta1] = useState(45);
  const [theta2, setTheta2] = useState(-30);
  const [theta3, setTheta3] = useState(20);
  const [isAutoTracing, setIsAutoTracing] = useState(false);

  // Link lengths (in canvas pixels)
  const L1 = 90;
  const L2 = 75;
  const L3 = 50;

  // Origin on 360x280 canvas
  const ox = 180;
  const oy = 230;

  // Forward Kinematics Calculation
  const rad1 = (theta1 * Math.PI) / 180;
  const rad2 = ((theta1 + theta2) * Math.PI) / 180;
  const rad3 = ((theta1 + theta2 + theta3) * Math.PI) / 180;

  const j1x = ox + L1 * Math.cos(rad1 - Math.PI / 2);
  const j1y = oy + L1 * Math.sin(rad1 - Math.PI / 2);

  const j2x = j1x + L2 * Math.cos(rad2 - Math.PI / 2);
  const j2y = j1y + L2 * Math.sin(rad2 - Math.PI / 2);

  const eex = j2x + L3 * Math.cos(rad3 - Math.PI / 2);
  const eey = j2y + L3 * Math.sin(rad3 - Math.PI / 2);

  // Calculated coordinates relative to robot base
  const relX = Math.round(eex - ox);
  const relY = Math.round(oy - eey);

  useEffect(() => {
    if (!isAutoTracing) return;
    let t = 0;
    const interval = setInterval(() => {
      t += 0.05;
      setTheta1(Math.round(45 + Math.sin(t) * 35));
      setTheta2(Math.round(-25 + Math.cos(t * 1.2) * 40));
      setTheta3(Math.round(15 + Math.sin(t * 1.5) * 45));
    }, 40);
    return () => clearInterval(interval);
  }, [isAutoTracing]);

  return (
    <div className="rounded-3xl border p-5 backdrop-blur-xl" style={{ backgroundColor: "var(--card-bg)", borderColor: "var(--card-border)" }}>
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-orange-500 animate-pulse" />
          <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-orange-400">
            Interactive 3-DOF Arm Kinematics Canvas
          </h4>
        </div>
        <button
          onClick={() => setIsAutoTracing(!isAutoTracing)}
          className="text-[10px] font-mono px-3 py-1 rounded-full border transition hover:scale-105 cursor-pointer"
          style={{
            borderColor: isAutoTracing ? "var(--primary-accent)" : "var(--card-border)",
            backgroundColor: isAutoTracing ? "rgba(255, 122, 0, 0.15)" : "transparent",
            color: isAutoTracing ? "var(--primary-accent)" : "var(--text-secondary)",
          }}
        >
          {isAutoTracing ? "Stop Trajectory" : "Auto-Trace Trajectory"}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
        {/* SVG Arm Graphic */}
        <div className="md:col-span-7 flex justify-center bg-black/30 rounded-2xl p-2 border border-white/5 relative overflow-hidden">
          <svg width="340" height="260" viewBox="0 0 360 270" className="w-full max-w-[340px]">
            {/* Grid Lines */}
            <defs>
              <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />

            {/* Base Pedestal */}
            <path d={`M ${ox - 35} ${oy + 14} L ${ox + 35} ${oy + 14} L ${ox + 20} ${oy} L ${ox - 20} ${oy} Z`} fill="#334155" />
            <circle cx={ox} cy={oy} r="14" fill="#1e293b" stroke="#FF7A00" strokeWidth="2.5" />

            {/* Arm Link 1 */}
            <line x1={ox} y1={oy} x2={j1x} y2={j1y} stroke="#FF7A00" strokeWidth="7" strokeLinecap="round" />
            {/* Joint 1 */}
            <circle cx={j1x} cy={j1y} r="8" fill="#0f172a" stroke="#22C55E" strokeWidth="2.5" />

            {/* Arm Link 2 */}
            <line x1={j1x} y1={j1y} x2={j2x} y2={j2y} stroke="#22C55E" strokeWidth="5.5" strokeLinecap="round" />
            {/* Joint 2 */}
            <circle cx={j2x} cy={j2y} r="7" fill="#0f172a" stroke="#06B6D4" strokeWidth="2" />

            {/* Arm Link 3 */}
            <line x1={j2x} y1={j2y} x2={eex} y2={eey} stroke="#06B6D4" strokeWidth="4" strokeLinecap="round" />

            {/* End Effector Gripper */}
            <circle cx={eex} cy={eey} r="6" fill="#F43F5E" className="animate-ping" opacity="0.6" />
            <circle cx={eex} cy={eey} r="5" fill="#F43F5E" stroke="#FFFFFF" strokeWidth="1.5" />

            {/* Trajectory Guide Arc */}
            <circle cx={ox} cy={oy} r={L1 + L2 + L3} fill="none" stroke="rgba(255, 122, 0, 0.12)" strokeDasharray="3 3" />
          </svg>
        </div>

        {/* Joint Sliders & Telemetry HUD */}
        <div className="md:col-span-5 space-y-3.5">
          <div>
            <div className="flex justify-between text-xs font-mono mb-1">
              <span className="text-orange-400">Joint θ₁ (Base Pitch)</span>
              <span className="font-bold">{theta1}°</span>
            </div>
            <input
              type="range"
              min="-80"
              max="110"
              value={theta1}
              onChange={(e) => { setIsAutoTracing(false); setTheta1(Number(e.target.value)); }}
              className="w-full accent-orange-500 cursor-pointer"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs font-mono mb-1">
              <span className="text-emerald-400">Joint θ₂ (Elbow Pitch)</span>
              <span className="font-bold">{theta2}°</span>
            </div>
            <input
              type="range"
              min="-120"
              max="90"
              value={theta2}
              onChange={(e) => { setIsAutoTracing(false); setTheta2(Number(e.target.value)); }}
              className="w-full accent-emerald-500 cursor-pointer"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs font-mono mb-1">
              <span className="text-cyan-400">Joint θ₃ (Wrist Pitch)</span>
              <span className="font-bold">{theta3}°</span>
            </div>
            <input
              type="range"
              min="-100"
              max="100"
              value={theta3}
              onChange={(e) => { setIsAutoTracing(false); setTheta3(Number(e.target.value)); }}
              className="w-full accent-cyan-500 cursor-pointer"
            />
          </div>

          {/* Telemetry Display */}
          <div className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-1 font-mono text-xs">
            <div className="text-[10px] uppercase text-gray-400 tracking-wider font-bold">End-Effector Pose (FK)</div>
            <div className="flex justify-between text-white">
              <span>X Coordinate:</span>
              <span className="text-cyan-400 font-bold">{relX} mm</span>
            </div>
            <div className="flex justify-between text-white">
              <span>Y Coordinate:</span>
              <span className="text-orange-400 font-bold">{relY} mm</span>
            </div>
            <div className="flex justify-between text-white">
              <span>End Angle:</span>
              <span className="text-emerald-400 font-bold">{theta1 + theta2 + theta3}°</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

