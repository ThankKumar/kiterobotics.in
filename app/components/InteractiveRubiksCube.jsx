"use client";

import { useEffect, useRef, useState } from "react";
import { Sparkles, RefreshCw, Zap, Compass, Play, RotateCw } from "lucide-react";

const CUBE_MATRICES = [
  { id: "2x2", label: "2x2 Matrix", size: 2, cubiePx: 80, stepPx: 80, halfPx: 40, desc: "Pocket Matrix (8 Cubies)" },
  { id: "3x3", label: "3x3 Matrix", size: 3, cubiePx: 64, stepPx: 64, halfPx: 32, desc: "Classic KITE (27 Cubies)" },
  { id: "4x4", label: "4x4 Matrix", size: 4, cubiePx: 48, stepPx: 48, halfPx: 24, desc: "Master Matrix (64 Cubies)" },
];

export default function InteractiveRubiksCube() {
  const [selectedMatrix, setSelectedMatrix] = useState("3x3");
  const [busy, setBusy] = useState(false);
  const [glowEffect, setGlowEffect] = useState(true);
  const [spinSpeed, setSpinSpeed] = useState("normal"); // "normal" | "turbo" | "paused"

  const cubeSceneRef = useRef(null);
  const cubeVPRef = useRef(null);
  const animFrameRef = useRef(null);

  // Store matrix dimensions & actions
  const actionsRef = useRef({
    scramble: null,
    solve: null,
    dance: null,
  });

  const matrixConfig = CUBE_MATRICES.find((m) => m.id === selectedMatrix) || CUBE_MATRICES[1];

  useEffect(() => {
    const cubeScene = cubeSceneRef.current;
    const cubeVP = cubeVPRef.current;
    if (!cubeScene || !cubeVP) return;

    const N = matrixConfig.size;
    const STEP_PX = matrixConfig.stepPx;
    const HALF_PX = matrixConfig.halfPx;

    // Palette
    const FC = {
      front: { bg: "#009B48", cls: "fc-green" },
      back: { bg: "#0051A2", cls: "fc-blue" },
      right: { bg: "#FF7A00", cls: "fc-orange" },
      left: { bg: "#C41E3A", cls: "fc-red" },
      top: { bg: "#FFFFFF", cls: "fc-white" },
      bottom: { bg: "#FFD500", cls: "fc-yellow" },
      inner: { bg: "#101322", cls: "fc-inner" },
    };

    const FACE_DEFS = [
      { key: "front", t: `translateZ(${HALF_PX}px)` },
      { key: "back", t: `rotateY(180deg) translateZ(${HALF_PX}px)` },
      { key: "right", t: `rotateY(90deg) translateZ(${HALF_PX}px)` },
      { key: "left", t: `rotateY(-90deg) translateZ(${HALF_PX}px)` },
      { key: "top", t: `rotateX(90deg) translateZ(${HALF_PX}px)` },
      { key: "bottom", t: `rotateX(-90deg) translateZ(${HALF_PX}px)` },
    ];

    const cubies = [];

    // Calculate grid coordinates centered around 0
    const coords = [];
    if (N === 2) {
      coords.push(-0.5, 0.5);
    } else if (N === 3) {
      coords.push(-1, 0, 1);
    } else if (N === 4) {
      coords.push(-1.5, -0.5, 0.5, 1.5);
    }

    const minCoord = coords[0];
    const maxCoord = coords[coords.length - 1];

    function makeCubie(lx, ly, lz) {
      const el = document.createElement("div");
      el.className = "cubie";
      el.style.width = `${STEP_PX}px`;
      el.style.height = `${STEP_PX}px`;
      el.style.margin = `-${HALF_PX}px 0 0 -${HALF_PX}px`;

      FACE_DEFS.forEach((fd) => {
        let fc = FC.inner;
        if (fd.key === "front" && lz === maxCoord) fc = FC.front;
        if (fd.key === "back" && lz === minCoord) fc = FC.back;
        if (fd.key === "right" && lx === maxCoord) fc = FC.right;
        if (fd.key === "left" && lx === minCoord) fc = FC.left;
        if (fd.key === "top" && ly === maxCoord) fc = FC.top;
        if (fd.key === "bottom" && ly === minCoord) fc = FC.bottom;

        const face = document.createElement("div");
        face.className = `cubie-face ${fc.cls}`;
        face.style.width = `${STEP_PX}px`;
        face.style.height = `${STEP_PX}px`;
        face.style.borderRadius = N >= 4 ? "6px" : "9px";
        face.style.transform = fd.t + (fc === FC.inner ? " scale(0.98)" : "");
        if (fc !== FC.inner) {
          face.style.backgroundColor = fc.bg;
          face.innerHTML = '<div class="gloss"></div><div class="shine"></div>';
        } else {
          face.style.backgroundColor = "#0b0f19";
        }
        el.appendChild(face);
      });

      const m = new window.DOMMatrix().translate(lx * STEP_PX, -ly * STEP_PX, lz * STEP_PX);
      el.style.transform = m.toString();
      return { el, m };
    }

    // Build the dynamic N x N x N cubies
    cubeScene.innerHTML = "";
    cubies.length = 0;

    for (let iy = coords.length - 1; iy >= 0; iy--) {
      for (let ix = 0; ix < coords.length; ix++) {
        for (let iz = coords.length - 1; iz >= 0; iz--) {
          const x = coords[ix];
          const y = coords[iy];
          const z = coords[iz];

          // Skip completely hidden center cubies for better DOM performance
          const isInterior =
            x > minCoord && x < maxCoord &&
            y > minCoord && y < maxCoord &&
            z > minCoord && z < maxCoord;

          if (isInterior) continue;

          const c = makeCubie(x, y, z);
          cubeScene.appendChild(c.el);
          cubies.push(c);
        }
      }
    }

    function snap(m) {
      if (N % 2 === 0) {
        // Even grid (e.g. 2x2, 4x4) where coordinates are half integers
        m.m41 = Math.round((m.m41 / STEP_PX) - 0.5) * STEP_PX + 0.5 * STEP_PX;
        m.m42 = Math.round((m.m42 / STEP_PX) - 0.5) * STEP_PX + 0.5 * STEP_PX;
        m.m43 = Math.round((m.m43 / STEP_PX) - 0.5) * STEP_PX + 0.5 * STEP_PX;
      } else {
        // Odd grid (e.g. 3x3)
        m.m41 = Math.round(m.m41 / STEP_PX) * STEP_PX;
        m.m42 = Math.round(m.m42 / STEP_PX) * STEP_PX;
        m.m43 = Math.round(m.m43 / STEP_PX) * STEP_PX;
      }

      ["m11", "m12", "m13", "m21", "m22", "m23", "m31", "m32", "m33"].forEach((f) => {
        if (Math.abs(m[f]) < 0.1) m[f] = 0;
        else m[f] = Math.sign(m[f]);
      });
    }

    function rotateLayer(axis, slice, angle, ms) {
      return new Promise((resolve) => {
        const layer = cubies.filter((c) => {
          const x = (c.m.m41 / STEP_PX);
          const y = (-c.m.m42 / STEP_PX);
          const z = (c.m.m43 / STEP_PX);
          const val = axis === "x" ? x : axis === "y" ? y : z;
          return Math.abs(val - slice) < 0.35;
        });

        if (layer.length === 0) {
          resolve();
          return;
        }

        const pivot = document.createElement("div");
        pivot.style.cssText = "position:absolute;width:0;height:0;transform-style:preserve-3d;";
        cubeScene.appendChild(pivot);
        layer.forEach((c) => pivot.appendChild(c.el));
        pivot.getBoundingClientRect(); // force layout

        if (ms > 0) {
          pivot.style.transition = `transform ${ms}ms cubic-bezier(0.34, 1.25, 0.64, 1)`;
        }
        pivot.style.transform =
          axis === "y"
            ? `rotateY(${angle}deg)`
            : axis === "x"
            ? `rotateX(${angle}deg)`
            : `rotateZ(${angle}deg)`;

        setTimeout(() => {
          const rotStr =
            axis === "y"
              ? `rotateY(${angle}deg)`
              : axis === "x"
              ? `rotateX(${angle}deg)`
              : `rotateZ(${angle}deg)`;
          const rotM = new window.DOMMatrix(rotStr);

          layer.forEach((c) => {
            c.m = rotM.multiply(c.m);
            snap(c.m);
            cubeScene.appendChild(c.el);
            c.el.style.transition = "none";
            c.el.style.transform = c.m.toString();
            void c.el.offsetHeight;
          });

          pivot.remove();
          resolve();
        }, ms + 30);
      });
    }

    // Build move combinations for current matrix size
    const MOVES = [];
    coords.forEach((cVal) => {
      MOVES.push({ axis: "y", slice: cVal, angle: 90 });
      MOVES.push({ axis: "y", slice: cVal, angle: -90 });
      MOVES.push({ axis: "x", slice: cVal, angle: 90 });
      MOVES.push({ axis: "x", slice: cVal, angle: -90 });
      MOVES.push({ axis: "z", slice: cVal, angle: 90 });
      MOVES.push({ axis: "z", slice: cVal, angle: -90 });
    });

    let moveHistory = [];
    let isBusyLocal = false;
    let manualMode = false;
    let manualTimer = null;

    let rotX = -22,
      rotY = 45;
    let velX = 0,
      velY = 0;
    let dragging = false,
      lx2 = 0,
      ly2 = 0;
    let lastDx = 0,
      lastDy = 0;

    function applyRot() {
      if (cubeScene) {
        cubeScene.style.transform = `rotateX(${rotX}deg) rotateY(${rotY}deg)`;
      }
    }

    function animRot() {
      if (!dragging) {
        velY *= 0.92;
        velX *= 0.92;
        if (!manualMode && !isBusyLocal) {
          const targetVelY = spinSpeed === "turbo" ? 1.4 : spinSpeed === "paused" ? 0 : 0.32;
          velY += (targetVelY - velY) * 0.03;
          velX += (0 - velX) * 0.03;
        }
        rotY += velY;
        rotX += velX;
        rotX = Math.max(-65, Math.min(65, rotX));
      }
      applyRot();
      animFrameRef.current = requestAnimationFrame(animRot);
    }

    // Drag handlers
    const onMouseDown = (e) => {
      dragging = true;
      lx2 = e.clientX;
      ly2 = e.clientY;
      velX = 0;
      velY = 0;
      lastDx = 0;
      lastDy = 0;
      manualMode = true;
      clearTimeout(manualTimer);
      e.preventDefault();
    };

    const onMouseMove = (e) => {
      if (!dragging) return;
      lastDx = (e.clientX - lx2) * 0.45;
      lastDy = (e.clientY - ly2) * 0.45;
      rotY += lastDx;
      rotX -= lastDy;
      rotX = Math.max(-65, Math.min(65, rotX));
      lx2 = e.clientX;
      ly2 = e.clientY;
    };

    const onMouseUp = () => {
      if (!dragging) return;
      dragging = false;
      velY = lastDx * 0.85;
      velX = -lastDy * 0.85;
      manualTimer = setTimeout(() => {
        manualMode = false;
      }, 7000);
    };

    // Touch handlers
    const onTouchStart = (e) => {
      if (!e.touches[0]) return;
      dragging = true;
      lx2 = e.touches[0].clientX;
      ly2 = e.touches[0].clientY;
      velX = 0;
      velY = 0;
      lastDx = 0;
      lastDy = 0;
      manualMode = true;
      clearTimeout(manualTimer);
    };

    const onTouchMove = (e) => {
      if (!dragging || !e.touches[0]) return;
      lastDx = (e.touches[0].clientX - lx2) * 0.45;
      lastDy = (e.touches[0].clientY - ly2) * 0.45;
      rotY += lastDx;
      rotX -= lastDy;
      rotX = Math.max(-65, Math.min(65, rotX));
      lx2 = e.touches[0].clientX;
      ly2 = e.touches[0].clientY;
    };

    const onTouchEnd = () => {
      dragging = false;
      velY = lastDx * 0.85;
      velX = -lastDy * 0.85;
      manualTimer = setTimeout(() => {
        manualMode = false;
      }, 7000);
    };

    cubeVP.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);

    cubeVP.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("touchend", onTouchEnd);

    animRot();

    // Attach actions
    actionsRef.current.scramble = async () => {
      if (isBusyLocal) return;
      isBusyLocal = true;
      setBusy(true);
      manualMode = true;
      clearTimeout(manualTimer);

      const count = N === 2 ? 8 : N === 3 ? 12 : 16;
      for (let i = 0; i < count; i++) {
        let m;
        do {
          m = MOVES[Math.floor(Math.random() * MOVES.length)];
        } while (
          moveHistory.length &&
          moveHistory[moveHistory.length - 1].axis === m.axis &&
          moveHistory[moveHistory.length - 1].slice === m.slice
        );
        moveHistory.push(m);
        await rotateLayer(m.axis, m.slice, m.angle, 160);
      }
      isBusyLocal = false;
      setBusy(false);
      manualTimer = setTimeout(() => {
        manualMode = false;
      }, 7000);
    };

    actionsRef.current.solve = async () => {
      if (isBusyLocal || !moveHistory.length) return;
      isBusyLocal = true;
      setBusy(true);
      manualMode = true;
      clearTimeout(manualTimer);

      const moves = [...moveHistory].reverse().map((m) => ({ ...m, angle: -m.angle }));
      for (const m of moves) {
        await rotateLayer(m.axis, m.slice, m.angle, 280);
      }
      moveHistory = [];
      isBusyLocal = false;
      setBusy(false);
      manualTimer = setTimeout(() => {
        manualMode = false;
      }, 7000);
    };

    // Kinetic dance move combo
    actionsRef.current.dance = async () => {
      if (isBusyLocal) return;
      isBusyLocal = true;
      setBusy(true);
      manualMode = true;
      clearTimeout(manualTimer);

      const danceSteps = [
        { axis: "y", slice: maxCoord, angle: 90 },
        { axis: "x", slice: maxCoord, angle: 90 },
        { axis: "y", slice: maxCoord, angle: -90 },
        { axis: "x", slice: maxCoord, angle: -90 },
      ];

      for (let r = 0; r < 2; r++) {
        for (const st of danceSteps) {
          await rotateLayer(st.axis, st.slice, st.angle, 140);
        }
      }

      isBusyLocal = false;
      setBusy(false);
      manualTimer = setTimeout(() => {
        manualMode = false;
      }, 7000);
    };

    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
      clearTimeout(manualTimer);
      cubeVP.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
      cubeVP.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
    };
  }, [selectedMatrix, spinSpeed, matrixConfig]);

  return (
    <div className="flex flex-col xl:flex-row items-center justify-center gap-8 w-full py-4">
      
      {/* ── LEFT / TOP: Matrix Selectors & Animation Controls ── */}
      <div className="flex xl:flex-col flex-wrap items-center justify-center gap-3 z-20">
        <div className="text-[10px] font-mono uppercase tracking-widest text-orange-400 font-bold mb-1 hidden xl:block">
          Select Matrix
        </div>

        {CUBE_MATRICES.map((mat) => {
          const isSelected = selectedMatrix === mat.id;
          return (
            <button
              key={mat.id}
              disabled={busy}
              onClick={() => setSelectedMatrix(mat.id)}
              className={`px-4 py-2.5 rounded-2xl text-xs font-black uppercase tracking-wider border transition-all duration-300 flex items-center gap-2 cursor-pointer ${
                isSelected
                  ? "scale-105 shadow-xl text-white"
                  : "hover:opacity-80 opacity-70"
              }`}
              style={{
                backgroundColor: isSelected ? "var(--primary-accent)" : "var(--card-bg)",
                borderColor: isSelected ? "var(--primary-accent)" : "var(--card-border)",
                color: isSelected ? "#FFFFFF" : "var(--text-primary)",
                boxShadow: isSelected ? "0 4px 20px rgba(255, 122, 0, 0.4)" : "none",
              }}
            >
              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: isSelected ? "#FFFFFF" : "var(--primary-accent)" }} />
              {mat.label}
            </button>
          );
        })}

        {/* Animation Quick FX */}
        <div className="pt-2 flex xl:flex-col gap-2 w-full">
          <button
            type="button"
            disabled={busy}
            onClick={() => actionsRef.current.dance?.()}
            className="px-3.5 py-2 rounded-xl text-[11px] font-mono border flex items-center justify-center gap-1.5 transition hover:scale-105 cursor-pointer"
            style={{
              backgroundColor: "rgba(6, 182, 212, 0.08)",
              borderColor: "rgba(6, 182, 212, 0.3)",
              color: "var(--primary-cyan)",
            }}
          >
            <Sparkles size={13} /> Dance FX
          </button>

          <button
            type="button"
            onClick={() => setSpinSpeed((prev) => (prev === "normal" ? "turbo" : prev === "turbo" ? "paused" : "normal"))}
            className="px-3.5 py-2 rounded-xl text-[11px] font-mono border flex items-center justify-center gap-1.5 transition hover:scale-105 cursor-pointer"
            style={{
              backgroundColor: "rgba(34, 197, 94, 0.08)",
              borderColor: "rgba(34, 197, 94, 0.3)",
              color: "var(--primary-green)",
            }}
          >
            <RotateCw size={13} className={spinSpeed === "turbo" ? "animate-spin" : ""} /> 
            {spinSpeed === "normal" ? "Normal Spin" : spinSpeed === "turbo" ? "Turbo Spin" : "Paused"}
          </button>
        </div>
      </div>

      {/* ── CENTER: 3D Interactive Rubik's Cube ── */}
      <div className="cube-wrapper relative flex flex-col items-center select-none">
        {/* Dynamic Glowing Aura Ring */}
        <div className={`cube-aura ${glowEffect ? "opacity-100" : "opacity-0"}`} />

        {/* 3D Viewport */}
        <div ref={cubeVPRef} className="cube-viewport cursor-grab active:cursor-grabbing">
          <div ref={cubeSceneRef} id="cubeScene" />
        </div>

        {/* Buttons (Scramble & Auto-Solve) */}
        <div className="cube-ui mt-10 text-center z-10 w-full max-w-sm">
          <div className="cube-btns flex items-center justify-center gap-3">
            <button
              type="button"
              disabled={busy}
              onClick={() => actionsRef.current.scramble?.()}
              className="px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider border transition-all duration-200 cursor-pointer disabled:opacity-50 hover:scale-105 active:scale-95 shadow-md"
              style={{
                backgroundColor: "var(--card-bg)",
                borderColor: "var(--primary-accent)",
                color: "var(--text-primary)",
              }}
            >
              Scramble
            </button>

            <button
              type="button"
              disabled={busy}
              onClick={() => actionsRef.current.solve?.()}
              className="px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider text-white transition-all duration-200 cursor-pointer disabled:opacity-50 hover:scale-105 active:scale-95 shadow-lg"
              style={{
                background: "linear-gradient(135deg, #FF7A00 0%, #22C55E 100%)",
              }}
            >
              Auto-Solve
            </button>
          </div>

          <div className="cube-hint text-[11px] font-mono mt-3 opacity-60" style={{ color: "var(--text-secondary)" }}>
            ✦ Drag to rotate cube &bull; Buttons to scramble / solve
          </div>
        </div>
      </div>

      <style jsx global>{`
        .cube-wrapper {
          position: relative;
          z-index: 2;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .cube-aura {
          position: absolute;
          inset: -45px;
          background: radial-gradient(circle at 50% 50%, rgba(255, 122, 0, 0.18) 0%, rgba(34, 197, 94, 0.1) 45%, transparent 70%);
          animation: cubeAuraPulse 4s ease-in-out infinite;
          pointer-events: none;
          border-radius: 50%;
        }

        @keyframes cubeAuraPulse {
          0%, 100% {
            transform: scale(1);
            opacity: 0.8;
          }
          50% {
            transform: scale(1.14);
            opacity: 1;
          }
        }

        .cube-viewport {
          width: 250px;
          height: 250px;
          perspective: 960px;
          perspective-origin: 50% 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          touch-action: none;
        }

        #cubeScene {
          width: 0;
          height: 0;
          transform-style: preserve-3d;
          transform: rotateX(-22deg) rotateY(45deg);
          will-change: transform;
        }

        .cubie {
          position: absolute;
          transform-style: preserve-3d;
        }

        .cubie-face {
          position: absolute;
          border: 3px solid #06070d;
          backface-visibility: visible;
        }

        .gloss {
          position: absolute;
          inset: 0;
          border-radius: 6px;
          background: linear-gradient(135deg, rgba(255, 255, 255, 0.28) 0%, transparent 52%);
          pointer-events: none;
          z-index: 1;
        }

        .shine {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          height: 38%;
          border-radius: 0 0 6px 6px;
          background: rgba(0, 0, 0, 0.22);
          pointer-events: none;
          z-index: 1;
        }

        .fc-red {
          background: #C41E3A;
          box-shadow: inset 0 -4px 0 rgba(0, 0, 0, 0.35), 0 0 12px rgba(196, 30, 58, 0.5);
        }

        .fc-orange {
          background: #FF7A00;
          box-shadow: inset 0 -4px 0 rgba(0, 0, 0, 0.35), 0 0 12px rgba(255, 122, 0, 0.5);
        }

        .fc-blue {
          background: #0051A2;
          box-shadow: inset 0 -4px 0 rgba(0, 0, 0, 0.35), 0 0 12px rgba(0, 81, 162, 0.55);
        }

        .fc-green {
          background: #009B48;
          box-shadow: inset 0 -4px 0 rgba(0, 0, 0, 0.35), 0 0 12px rgba(0, 155, 72, 0.55);
        }

        .fc-yellow {
          background: #FFD500 !important;
          box-shadow: inset 0 -4px 0 rgba(0, 0, 0, 0.35), 0 0 12px rgba(255, 213, 0, 0.55);
        }

        .fc-white {
          background: #FFFFFF !important;
          box-shadow: inset 0 -4px 0 rgba(0, 0, 0, 0.15), 0 0 8px rgba(255, 255, 255, 0.3);
        }

        .fc-inner {
          background: transparent !important;
          box-shadow: none !important;
          border-color: transparent !important;
          opacity: 0;
        }
      `}</style>
    </div>
  );
}
