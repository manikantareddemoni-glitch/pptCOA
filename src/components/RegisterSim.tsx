import { useState } from "react";
import { RotateCcw, Zap } from "lucide-react";

const toBin4 = (n: number) => (n & 0xf).toString(2).padStart(4, "0");

export function RegisterSim() {
  const [dVal, setDVal] = useState(10); // 1010
  const [en, setEn] = useState(true);
  const [qVal, setQVal] = useState(0);
  const [clkAnim, setClkAnim] = useState(false);
  const [rstAnim, setRstAnim] = useState(false);
  const [status, setStatus] = useState("Set D[3:0] and EN, then pulse CLK ↑ to observe edge-triggered capture.");

  const pulseClk = () => {
    setClkAnim(true);
    window.setTimeout(() => setClkAnim(false), 650);
    if (en) {
      setQVal(dVal);
      setStatus(`CLK ↑ & EN=1 → Captured D (${toBin4(dVal)}) into Q!`);
    } else {
      setStatus(`CLK ↑ & EN=0 → Write disabled! Q holds ${toBin4(qVal)}.`);
    }
  };

  const triggerReset = () => {
    setRstAnim(true);
    window.setTimeout(() => setRstAnim(false), 550);
    setQVal(0);
    setStatus("RST=1 (Async) → Register immediately cleared to 0000 without waiting for CLK.");
  };

  return (
    <div className="md-columns" style={{ gap: 14 }}>
      {/* Left: Controls + Explanation */}
      <div className="md-card" style={{ gap: 10 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <h3>How a 4-Bit Register (REG_4BIT) Works</h3>
          <span className="pill-src">D FLIP-FLOP</span>
        </div>

        <ul className="md-list" style={{ fontSize: 12.8 }}>
          <li><strong>Data Input <code className="md-inline-code">D[3:0]</code>:</strong> 4-bit value arriving from <code className="md-inline-code">common_bus</code>.</li>
          <li><strong>Enable <code className="md-inline-code">EN</code>:</strong> Only loads when <code className="md-inline-code">EN = 1</code> (from 1:4 Demux); otherwise holds <code className="md-inline-code">Q</code>.</li>
          <li><strong>Clock <code className="md-inline-code">CLK ↑</code>:</strong> Rising edge (<code className="md-inline-code">0 → 1</code>) updates <code className="md-inline-code">Q ← D</code> synchronously.</li>
          <li><strong>Reset <code className="md-inline-code">RST</code>:</strong> Asynchronous clear resets <code className="md-inline-code">Q = 0000</code> immediately.</li>
        </ul>

        <div style={{ background: "var(--color-bg-slide)", border: "1px solid var(--color-border)", borderRadius: 8, padding: 11, display: "flex", flexDirection: "column", gap: 9 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <div className="notes-stat-label" style={{ marginBottom: 4 }}>DATA INPUT D[3:0] = {toBin4(dVal)} (DEC {dVal})</div>
              <div style={{ display: "flex", gap: 5 }}>
                {[3, 2, 1, 0].map((b) => {
                  const on = ((dVal >> b) & 1) === 1;
                  return (
                    <button key={b} className={`bit-btn ${on ? "active" : ""}`} onClick={() => setDVal((v) => v ^ (1 << b))}>
                      {on ? "1" : "0"}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <div className="notes-stat-label" style={{ marginBottom: 4 }}>ENABLE (EN)</div>
              <div style={{ display: "flex", gap: 5 }}>
                <button className={`bit-btn green ${en ? "active" : ""}`} onClick={() => setEn(true)}>1 (Load)</button>
                <button className={`bit-btn ${!en ? "active" : ""}`} onClick={() => setEn(false)}>0 (Hold)</button>
              </div>
            </div>
          </div>

          <div style={{ display: "flex", gap: 8 }}>
            <button className="bar-btn primary mono-btn" style={{ flex: 1, justifyContent: "center" }} onClick={pulseClk}>
              <Zap size={14} /> Pulse CLK ↑ (0 → 1)
            </button>
            <button className="bar-btn mono-btn" style={{ border: "1px solid var(--color-danger-border)", color: "var(--color-danger-text)", background: "var(--color-danger-bg)" }} onClick={triggerReset}>
              <RotateCcw size={14} /> Async Reset
            </button>
          </div>
        </div>

        <div className="callout-box" style={{ marginTop: "auto", fontFamily: "var(--font-mono)", fontSize: 11.5 }}>
          {status}
        </div>
      </div>

      {/* Right: Animated SVG Register Internal Visualization */}
      <div className="md-card" style={{ justifyContent: "space-between" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <h3>Live Animated Register Internals</h3>
          <span className={en ? "pill-dst" : "pill-warn"}>{en ? "EN = 1 (ARMED)" : "EN = 0 (LOCKED)"}</span>
        </div>

        <svg viewBox="0 0 520 320" style={{ width: "100%", height: "290px" }}>
          <defs>
            <marker id="regArr" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
              <path d="M0,1 L7,4 L0,7 Z" fill="#1D4ED8" />
            </marker>
            <marker id="regArrGreen" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
              <path d="M0,1 L7,4 L0,7 Z" fill="#15803D" />
            </marker>
          </defs>

          {/* D input wire */}
          <line
            x1="30"
            y1="86"
            x2="178"
            y2="86"
            stroke={en ? "#1D4ED8" : "#94A3B8"}
            strokeWidth="3"
            className={en ? "wire-flow" : ""}
            markerEnd="url(#regArr)"
          />
          <rect x="20" y="54" width="96" height="24" rx="5" fill="#E0F2FE" stroke="#7DD3FC" />
          <text x="68" y="70" textAnchor="middle" fontFamily="IBM Plex Mono" fontSize="11.5" fontWeight="700" fill="#0369A1">
            D = {toBin4(dVal)}
          </text>

          {/* EN input wire */}
          <line
            x1="30"
            y1="146"
            x2="178"
            y2="146"
            stroke={en ? "#15803D" : "#B45309"}
            strokeWidth="2.5"
            className={en ? "wire-flow" : ""}
          />
          <rect x="20" y="128" width="96" height="24" rx="5" fill={en ? "#DCFCE7" : "#FEF3C7"} stroke={en ? "#86EFAC" : "#FCD34D"} />
          <text x="68" y="144" textAnchor="middle" fontFamily="IBM Plex Mono" fontSize="11" fontWeight="700" fill={en ? "#15803D" : "#B45309"}>
            EN = {en ? "1" : "0"}
          </text>

          {/* CLK input wire + waveform */}
          <line
            x1="30"
            y1="206"
            x2="178"
            y2="206"
            stroke={clkAnim ? "#1D4ED8" : "#64748B"}
            strokeWidth={clkAnim ? "3.5" : "2"}
          />
          <rect x="20" y="188" width="96" height="24" rx="5" fill={clkAnim ? "#EFF6FF" : "#F1F5F9"} stroke={clkAnim ? "#1D4ED8" : "#CBD5E1"} />
          <text x="68" y="204" textAnchor="middle" fontFamily="IBM Plex Mono" fontSize="11" fontWeight="700" fill={clkAnim ? "#1D4ED8" : "#475569"}>
            {clkAnim ? "CLK: 0→1 ↑" : "CLK: IDLE"}
          </text>

          {/* RST wire */}
          <line
            x1="30"
            y1="262"
            x2="178"
            y2="262"
            stroke={rstAnim ? "#B91C1C" : "#CBD5E1"}
            strokeWidth={rstAnim ? "3.5" : "2"}
          />
          <rect x="20" y="244" width="96" height="24" rx="5" fill={rstAnim ? "#FEE2E2" : "#F1F5F9"} stroke={rstAnim ? "#FCA5A5" : "#CBD5E1"} />
          <text x="68" y="260" textAnchor="middle" fontFamily="IBM Plex Mono" fontSize="11" fontWeight="700" fill={rstAnim ? "#B91C1C" : "#64748B"}>
            RST = {rstAnim ? "1" : "0"}
          </text>

          {/* Register Core Box */}
          <rect
            x="184"
            y="42"
            width="174"
            height="240"
            rx="12"
            fill={rstAnim ? "#FEE2E2" : clkAnim && en ? "#DCFCE7" : "#FFFFFF"}
            stroke={clkAnim ? "#1D4ED8" : "#1E293B"}
            strokeWidth={clkAnim ? "3" : "2"}
            style={{ transition: "all 0.2s ease" }}
          />
          <text x="271" y="70" textAnchor="middle" fontFamily="IBM Plex Mono" fontSize="12" fontWeight="700" fill="#1D4ED8">
            REG_4BIT (4x D-FF)
          </text>

          {/* Clock triangle */}
          <polygon points="184,197 199,206 184,215" fill="none" stroke="#1E293B" strokeWidth="1.8" />

          {/* Stored bits inside */}
          <rect x="206" y="102" width="130" height="84" rx="8" fill="#F8FAFC" stroke="#CBD5E1" />
          <text x="271" y="124" textAnchor="middle" fontFamily="IBM Plex Mono" fontSize="10" fontWeight="600" fill="#64748B">
            STORED STATE
          </text>
          <text x="271" y="164" textAnchor="middle" fontFamily="IBM Plex Mono" fontSize="28" fontWeight="700" fill="#1E293B">
            {toBin4(qVal)}
          </text>

          <text x="271" y="216" textAnchor="middle" fontFamily="IBM Plex Mono" fontSize="10.5" fill="#475569">
            {en ? "Captures D on CLK ↑" : "Feedback holds Q"}
          </text>
          <text x="271" y="256" textAnchor="middle" fontFamily="IBM Plex Mono" fontSize="10" fill="#64748B">
            Hex: {qVal.toString(16).toUpperCase()} • Dec: {qVal}
          </text>

          {/* Output Q wire */}
          <line
            x1="358"
            y1="144"
            x2="486"
            y2="144"
            stroke="#15803D"
            strokeWidth="3"
            className="wire-flow"
            markerEnd="url(#regArrGreen)"
          />
          <rect x="386" y="104" width="114" height="30" rx="6" fill="#DCFCE7" stroke="#86EFAC" />
          <text x="443" y="124" textAnchor="middle" fontFamily="IBM Plex Mono" fontSize="12" fontWeight="700" fill="#15803D">
            Q = {toBin4(qVal)}
          </text>
        </svg>
      </div>
    </div>
  );
}
