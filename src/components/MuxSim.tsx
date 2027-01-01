import { useEffect, useState } from "react";
import { Pause, Play } from "lucide-react";

const toBin4 = (n: number) => (n & 0xf).toString(2).padStart(4, "0");

export function MuxSim() {
  const [regs, setRegs] = useState<[number, number, number, number]>([5, 3, 12, 9]);
  const [src, setSrc] = useState(0);
  const [dst, setDst] = useState(2);
  const [write, setWrite] = useState(true);
  const [autoCycle, setAutoCycle] = useState(true);

  useEffect(() => {
    if (!autoCycle) return;
    const id = window.setInterval(() => {
      setSrc((s) => (s + 1) % 4);
      setDst((d) => (d + 1) % 4);
    }, 2200);
    return () => clearInterval(id);
  }, [autoCycle]);

  const cycleReg = (idx: number) => {
    setAutoCycle(false);
    setRegs((prev) => {
      const next = [...prev] as [number, number, number, number];
      next[idx] = (next[idx] + 1) & 0xf;
      return next;
    });
  };

  const selectedVal = regs[src];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 10, flex: 1 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontSize: 14, color: "var(--text-dark)" }}>
          <strong>MUX</strong> picks <strong>1 source register</strong> to read; <strong>DEMUX</strong> turns ON <strong>1 target register</strong> to write.
        </span>
        <button className="nav-btn" style={{ height: 30, fontSize: 12 }} onClick={() => setAutoCycle((a) => !a)}>
          {autoCycle ? <Pause size={13} /> : <Play size={13} />}
          {autoCycle ? "Pause Auto-Demo" : "Auto-Play"}
        </button>
      </div>

      <div className="md-columns" style={{ gap: 14 }}>
        {/* Left: 4:1 Multiplexer Interactive Simulation */}
        <div className="md-card" style={{ gap: 8 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <h3>4:1 Multiplexer (Picks Source)</h3>
            <span className="pill-src">src = {src.toString(2).padStart(2, "0")} → R{src}</span>
          </div>

          <div style={{ display: "flex", gap: 4, alignItems: "center" }}>
            <span className="notes-stat-label">SELECT src:</span>
            {[0, 1, 2, 3].map((i) => (
              <button key={i} className={`bit-btn ${src === i ? "active" : ""}`} onClick={() => { setAutoCycle(false); setSrc(i); }}>
                {i.toString(2).padStart(2, "0")} (R{i})
              </button>
            ))}
          </div>

        <svg viewBox="0 0 500 250" style={{ width: "100%", flex: 1 }}>
          <defs>
            <marker id="muxArr" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
              <path d="M0,1 L7,4 L0,7 Z" fill="#1D4ED8" />
            </marker>
          </defs>

          {[0, 1, 2, 3].map((i) => {
            const y = 26 + i * 50;
            const active = src === i;
            return (
              <g key={i} onClick={() => cycleReg(i)} style={{ cursor: "pointer" }}>
                <rect
                  x="16"
                  y={y}
                  width="110"
                  height="34"
                  rx="6"
                  fill={active ? "#E0F2FE" : "#F8FAFC"}
                  stroke={active ? "#0369A1" : "#CBD5E1"}
                  strokeWidth={active ? "2" : "1.2"}
                />
                <text x="71" y={y + 21} textAnchor="middle" fontFamily="IBM Plex Mono" fontSize="11.5" fontWeight="700" fill={active ? "#0369A1" : "#64748B"}>
                  R{i}: {toBin4(regs[i])}
                </text>
                <line
                  x1="126"
                  y1={y + 17}
                  x2="232"
                  y2={y + 17}
                  stroke={active ? "#1D4ED8" : "#CBD5E1"}
                  strokeWidth={active ? "3.2" : "1.5"}
                  className={active ? "wire-flow" : ""}
                />
              </g>
            );
          })}

          {/* Trapezoid MUX */}
          <polygon points="234,24 316,58 316,184 234,218" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="2.2" />
          {/* Active internal route */}
          <line
            x1="234"
            y1={43 + src * 50}
            x2="316"
            y2="121"
            stroke="#93C5FD"
            strokeWidth="3"
            strokeDasharray="5 4"
            className="wire-flow"
          />
          <text x="275" y="114" textAnchor="middle" fontFamily="IBM Plex Mono" fontSize="13" fontWeight="700" fill="#1D4ED8">
            4:1 MUX
          </text>
          <text x="275" y="134" textAnchor="middle" fontFamily="IBM Plex Mono" fontSize="10.5" fontWeight="600" fill="#1E293B">
            In[{src}] → Out
          </text>

          {/* Select line */}
          <line x1="275" y1="238" x2="275" y2="204" stroke="#1D4ED8" strokeWidth="2.2" markerEnd="url(#muxArr)" />
          <text x="275" y="248" textAnchor="middle" fontFamily="IBM Plex Mono" fontSize="11" fontWeight="700" fill="#1D4ED8">
            src = {src.toString(2).padStart(2, "0")}
          </text>

          {/* Output */}
          <line x1="316" y1="121" x2="380" y2="121" stroke="#1D4ED8" strokeWidth="3.2" className="wire-flow" markerEnd="url(#muxArr)" />
          <rect x="386" y="96" width="102" height="50" rx="8" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.8" />
          <text x="437" y="115" textAnchor="middle" fontFamily="IBM Plex Mono" fontSize="10" fontWeight="700" fill="#1D4ED8">
            OUT (SRC_A)
          </text>
          <text x="437" y="136" textAnchor="middle" fontFamily="IBM Plex Mono" fontSize="16" fontWeight="700" fill="#1E293B">
            {toBin4(selectedVal)}
          </text>
        </svg>

        <div className="callout-box" style={{ marginTop: "auto", fontSize: 12 }}>
          Only input <strong>R{src} ({toBin4(selectedVal)})</strong> passes through to the output; the other 3 inputs are isolated.
        </div>
      </div>

        <div className="md-card" style={{ gap: 8 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <h3>1:4 Demultiplexer (Enables Target)</h3>
            <span className={write ? "pill-dst" : "pill-warn"}>
              {write ? `dst=${dst.toString(2).padStart(2, "0")} → EN${dst}=1` : "write=0 → ALL 0"}
            </span>
          </div>

          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 6 }}>
            <div style={{ display: "flex", gap: 4, alignItems: "center" }}>
              <span className="notes-stat-label">dst:</span>
              {[0, 1, 2, 3].map((i) => (
                <button key={i} className={`bit-btn green ${dst === i ? "active" : ""}`} onClick={() => { setAutoCycle(false); setDst(i); }}>
                  {i.toString(2).padStart(2, "0")} (R{i})
                </button>
              ))}
            </div>
            <div style={{ display: "flex", gap: 4 }}>
              <button className={`bit-btn green ${write ? "active" : ""}`} onClick={() => { setAutoCycle(false); setWrite(true); }}>w=1</button>
              <button className={`bit-btn ${!write ? "active" : ""}`} onClick={() => { setAutoCycle(false); setWrite(false); }}>w=0</button>
            </div>
          </div>

        <svg viewBox="0 0 500 250" style={{ width: "100%", flex: 1 }}>
          <defs>
            <marker id="demuxArr" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
              <path d="M0,1 L7,4 L0,7 Z" fill="#15803D" />
            </marker>
          </defs>

          {/* Input write */}
          <rect x="16" y="100" width="96" height="42" rx="6" fill={write ? "#DCFCE7" : "#F1F5F9"} stroke={write ? "#86EFAC" : "#CBD5E1"} strokeWidth="1.6" />
          <text x="64" y="118" textAnchor="middle" fontFamily="IBM Plex Mono" fontSize="10.5" fontWeight="700" fill={write ? "#15803D" : "#64748B"}>
            write
          </text>
          <text x="64" y="135" textAnchor="middle" fontFamily="IBM Plex Mono" fontSize="14" fontWeight="700" fill={write ? "#15803D" : "#64748B"}>
            {write ? "1" : "0"}
          </text>
          <line x1="112" y1="121" x2="180" y2="121" stroke={write ? "#15803D" : "#CBD5E1"} strokeWidth={write ? "3" : "1.5"} className={write ? "wire-flow" : ""} />

          {/* Demux trapezoid */}
          <polygon points="182,58 264,24 264,218 182,184" fill="#F0FDF4" stroke="#15803D" strokeWidth="2.2" />
          {write && (
            <line
              x1="182"
              y1="121"
              x2="264"
              y2={43 + dst * 50}
              stroke="#86EFAC"
              strokeWidth="3"
              strokeDasharray="5 4"
              className="wire-flow"
            />
          )}
          <text x="223" y="114" textAnchor="middle" fontFamily="IBM Plex Mono" fontSize="12" fontWeight="700" fill="#15803D">
            1:4 DEMUX
          </text>
          <text x="223" y="134" textAnchor="middle" fontFamily="IBM Plex Mono" fontSize="10" fontWeight="600" fill="#1E293B">
            Write En
          </text>

          {/* dst line */}
          <line x1="223" y1="238" x2="223" y2="204" stroke="#15803D" strokeWidth="2.2" markerEnd="url(#demuxArr)" />
          <text x="223" y="248" textAnchor="middle" fontFamily="IBM Plex Mono" fontSize="11" fontWeight="700" fill="#15803D">
            dst = {dst.toString(2).padStart(2, "0")}
          </text>

          {/* 4 outputs EN0..EN3 */}
          {[0, 1, 2, 3].map((i) => {
            const y = 26 + i * 50;
            const active = write && dst === i;
            return (
              <g key={i}>
                <line
                  x1="264"
                  y1={y + 17}
                  x2="366"
                  y2={y + 17}
                  stroke={active ? "#15803D" : "#CBD5E1"}
                  strokeWidth={active ? "3" : "1.5"}
                  className={active ? "wire-flow" : ""}
                />
                <rect
                  x="372"
                  y={y}
                  width="112"
                  height="34"
                  rx="6"
                  fill={active ? "#DCFCE7" : "#F8FAFC"}
                  stroke={active ? "#86EFAC" : "#CBD5E1"}
                  strokeWidth={active ? "2" : "1.2"}
                />
                <text x="428" y={y + 21} textAnchor="middle" fontFamily="IBM Plex Mono" fontSize="11.5" fontWeight="700" fill={active ? "#15803D" : "#64748B"}>
                  EN{i} = {active ? "1 (LOAD)" : "0"}
                </text>
              </g>
            );
          })}
        </svg>

        <div className="callout-box" style={{ marginTop: "auto", fontSize: 12 }}>
          Only <code className="md-inline-code">R{dst}</code> is unlocked when <code className="md-inline-code">write = 1</code>.
        </div>
      </div>
      </div>
    </div>
  );
}
