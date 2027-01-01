import { useEffect, useState } from "react";
import { Pause, Play } from "lucide-react";

const STEPS = [
  {
    title: "Step 1: Source Register (R0) Sends Data to Bus",
    desc: "src = 00 selects R0 (0101). Data leaves R0 and enters the 4:1 Source MUX.",
    activeStage: 0,
    busVal: "0101",
    r: ["0101", "0011", "0000", "0000"],
  },
  {
    title: "Step 2: Data Travels on the Shared Common Bus",
    desc: "bus_sel = 00 puts R0 (0101) onto the common_bus. All registers can see this wire.",
    activeStage: 1,
    busVal: "0101",
    r: ["0101", "0011", "0000", "0000"],
  },
  {
    title: "Step 3: Target Register (R2) Saves Data on Clock ↑",
    desc: "dst = 10 & write = 1 turn ON EN2. When CLK ticks (0 → 1), R2 copies 0101!",
    activeStage: 2,
    busVal: "0101",
    r: ["0101", "0011", "0101", "0000"],
  },
];

export function CommonBusFlowSim() {
  const [stepIdx, setStepIdx] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);

  useEffect(() => {
    if (!autoPlay) return;
    const id = window.setInterval(() => {
      setStepIdx((s) => (s + 1) % STEPS.length);
    }, 2400);
    return () => clearInterval(id);
  }, [autoPlay]);

  const cur = STEPS[stepIdx];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14, flex: 1 }}>
      {/* Top Simple Explanation + Controls */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
        <div className="tab-row">
          {STEPS.map((s, idx) => (
            <button
              key={s.title}
              className={`tab-btn ${stepIdx === idx ? "active" : ""}`}
              onClick={() => {
                setAutoPlay(false);
                setStepIdx(idx);
              }}
            >
              Step {idx + 1}
            </button>
          ))}
        </div>

        <button className="nav-btn" onClick={() => setAutoPlay((a) => !a)}>
          {autoPlay ? <Pause size={14} /> : <Play size={14} />}
          {autoPlay ? "Pause Auto-Demo" : "Auto-Play Animation"}
        </button>
      </div>

      {/* Animated SVG Bus Diagram */}
      <div className="box" style={{ background: "#FFFFFF", flex: 1, justifyContent: "center", padding: 14 }}>
        <svg viewBox="0 0 1100 295" style={{ width: "100%", flex: 1 }}>
          <defs>
            <marker id="busFlowArr" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
              <path d="M0,1 L7,4 L0,7 Z" fill="#1E3A8A" />
            </marker>
            <marker id="busFlowGreen" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
              <path d="M0,1 L7,4 L0,7 Z" fill="#15803D" />
            </marker>
          </defs>

          {/* 4 Registers */}
          {cur.r.map((val, i) => {
            const x = 40 + i * 260;
            const isSrc = i === 0 && cur.activeStage >= 0;
            const isDst = i === 2 && cur.activeStage === 2;
            return (
              <g key={i}>
                <rect
                  x={x}
                  y="24"
                  width="190"
                  height="78"
                  rx="8"
                  fill={isDst ? "#DCFCE7" : isSrc ? "#EFF6FF" : "#F8FAFC"}
                  stroke={isDst ? "#15803D" : isSrc ? "#1E3A8A" : "#CBD5E1"}
                  strokeWidth={isDst || isSrc ? "2.5" : "1.5"}
                  style={{ transition: "all 0.35s ease" }}
                />
                <text x={x + 95} y="50" textAnchor="middle" fontFamily="Inter" fontSize="14" fontWeight="700" fill={isDst ? "#15803D" : isSrc ? "#1E3A8A" : "#475569"}>
                  Register R{i} {isSrc ? "(SOURCE)" : isDst ? "(SAVED!)" : ""}
                </text>
                <text x={x + 95} y="82" textAnchor="middle" fontFamily="IBM Plex Mono" fontSize="22" fontWeight="700" fill="#0F172A">
                  {val}
                </text>

                {/* Out to Bus */}
                <line
                  x1={x + 65}
                  y1="102"
                  x2={x + 65}
                  y2="188"
                  stroke={i === 0 && cur.activeStage >= 0 ? "#1E3A8A" : "#CBD5E1"}
                  strokeWidth={i === 0 && cur.activeStage >= 0 ? "3" : "1.5"}
                  className={i === 0 && cur.activeStage >= 0 ? "wire-flow" : ""}
                  markerEnd={i === 0 ? "url(#busFlowArr)" : undefined}
                />

                {/* In from Bus */}
                <line
                  x1={x + 125}
                  y1="194"
                  x2={x + 125}
                  y2="108"
                  stroke={i === 2 && cur.activeStage === 2 ? "#15803D" : "#CBD5E1"}
                  strokeWidth={i === 2 && cur.activeStage === 2 ? "3.2" : "1.5"}
                  className={i === 2 && cur.activeStage === 2 ? "wire-flow" : ""}
                  markerEnd={i === 2 && cur.activeStage === 2 ? "url(#busFlowGreen)" : undefined}
                />
              </g>
            );
          })}

          {/* Shared Common Bus Highway */}
          <rect
            x="35"
            y="194"
            width="980"
            height="48"
            rx="8"
            fill={cur.activeStage >= 1 ? "#EFF6FF" : "#F1F5F9"}
            stroke="#1E3A8A"
            strokeWidth="2.5"
          />
          <line
            x1="48"
            y1="218"
            x2="1002"
            y2="218"
            stroke="#1E3A8A"
            strokeWidth="3"
            className={cur.activeStage >= 1 ? "wire-flow" : ""}
          />
          <rect x="370" y="202" width="310" height="32" rx="6" fill="#1E3A8A" />
          <text x="525" y="223" textAnchor="middle" fontFamily="IBM Plex Mono" fontSize="14" fontWeight="700" fill="#FFFFFF">
            COMMON BUS = {cur.busVal} (R0 → Bus → R2)
          </text>

          {/* Animated traveling data packet */}
          {cur.activeStage >= 1 && (
            <circle cx={cur.activeStage === 1 ? 360 : 685} cy="218" r="9" fill="#15803D" style={{ transition: "cx 0.6s ease" }} />
          )}

          {/* Control Strip at bottom */}
          <text x="525" y="274" textAnchor="middle" fontFamily="Inter" fontSize="15" fontWeight="700" fill="#0F172A">
            {cur.title} — {cur.desc}
          </text>
        </svg>
      </div>

      <div className="note-banner">
        <strong>In Simple Words:</strong> All 4 registers share <strong>one bus road</strong>. Only one register puts data onto the road (<code className="code-chip">src</code>), and only one register picks it up (<code className="code-chip">dst</code>) when the clock ticks!
      </div>
    </div>
  );
}
