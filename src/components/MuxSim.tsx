import { useEffect, useState } from "react";
import { Pause, Play } from "lucide-react";

const toBin4 = (n: number) => (n & 0xf).toString(2).padStart(4, "0");

export function MuxSim({ mode = "mux" }: { mode?: "mux" | "demux" }) {
  const [regs, setRegs] = useState<[number, number, number, number]>([5, 3, 12, 9]);
  const [src, setSrc] = useState(0);
  const [dst, setDst] = useState(2);
  const [write, setWrite] = useState(true);
  const [autoCycle, setAutoCycle] = useState(true);

  useEffect(() => {
    if (!autoCycle) return;
    const id = window.setInterval(() => {
      if (mode === "mux") {
        setSrc((s) => (s + 1) % 4);
      } else {
        setDst((d) => (d + 1) % 4);
      }
    }, 2200);
    return () => clearInterval(id);
  }, [autoCycle, mode]);

  const cycleReg = (idx: number) => {
    setAutoCycle(false);
    setRegs((prev) => {
      const next = [...prev] as [number, number, number, number];
      next[idx] = (next[idx] + 1) & 0xf;
      return next;
    });
  };

  const selectedVal = regs[src];

  if (mode === "mux") {
    return (
      <div className="md-columns" style={{ gap: 16 }}>
        <div className="md-card" style={{ gap: 12 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <h3>What Does a 4:1 Multiplexer Do?</h3>
            <button className="nav-btn" style={{ height: 30, fontSize: 12, padding: "0 10px" }} onClick={() => setAutoCycle((a) => !a)}>
              {autoCycle ? <Pause size={13} /> : <Play size={13} />}
              {autoCycle ? "Pause Auto" : "Auto-Play"}
            </button>
          </div>

          <ul className="md-list" style={{ fontSize: 15 }}>
            <li><strong>4-to-1 Selector:</strong> Connects <strong>4 register outputs</strong> (<code className="md-inline-code">R0–R3</code>) to <strong>1 shared output wire</strong>.</li>
            <li><strong>Select Switch (<code className="md-inline-code">src</code>):</strong> A 2-bit number (<code className="md-inline-code">00, 01, 10, 11</code>) chooses which register speaks right now.</li>
            <li><strong>Prevents Wire Clash:</strong> Only 1 source passes through at a time; the other 3 stay blocked.</li>
            <li><strong>Where We Use It:</strong> Used 3 times in our circuit — <code className="md-inline-code">Src A</code>, <code className="md-inline-code">Src B</code>, and <code className="md-inline-code">Bus Mode</code>.</li>
          </ul>

          <div style={{ background: "#F8FAFC", border: "1px solid var(--border)", borderRadius: 8, padding: 12, display: "flex", flexDirection: "column", gap: 8 }}>
            <div className="notes-stat-label">SELECT SOURCE REGISTER (src = {src.toString(2).padStart(2, "0")})</div>
            <div style={{ display: "flex", gap: 6 }}>
              {[0, 1, 2, 3].map((i) => (
                <button
                  key={i}
                  className={`bit-btn ${src === i ? "active" : ""}`}
                  style={{ flex: 1 }}
                  onClick={() => {
                    setAutoCycle(false);
                    setSrc(i);
                  }}
                >
                  {i.toString(2).padStart(2, "0")} (R{i})
                </button>
              ))}
            </div>
          </div>

          <div className="callout-box" style={{ marginTop: "auto", fontSize: 13.5 }}>
            Only <strong>R{src} ({toBin4(selectedVal)})</strong> passes through; click any <code className="md-inline-code">R0–R3</code> box in the diagram to change its value!
          </div>
        </div>

        <div className="md-card" style={{ gap: 8 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <h3>Live 4:1 MUX Simulation</h3>
            <span className="pill-src">src = {src.toString(2).padStart(2, "0")} → R{src} ({toBin4(selectedVal)})</span>
          </div>

          <svg viewBox="0 0 500 265" style={{ width: "100%", flex: 1 }}>
            <defs>
              <marker id="muxArr" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
                <path d="M0,1 L7,4 L0,7 Z" fill="#4F46E5" />
              </marker>
            </defs>

            {[0, 1, 2, 3].map((i) => {
              const y = 24 + i * 52;
              const active = src === i;
              return (
                <g key={i} onClick={() => cycleReg(i)} style={{ cursor: "pointer" }}>
                  <rect
                    x="14"
                    y={y}
                    width="114"
                    height="36"
                    rx="6"
                    fill={active ? "#EEF2FF" : "#F8FAFC"}
                    stroke={active ? "#4F46E5" : "#CBD5E1"}
                    strokeWidth={active ? "2" : "1.2"}
                  />
                  <text x="71" y={y + 22} textAnchor="middle" fontFamily="IBM Plex Mono" fontSize="12" fontWeight="700" fill={active ? "#3730A3" : "#64748B"}>
                    R{i}: {toBin4(regs[i])}
                  </text>
                  <line
                    x1="128"
                    y1={y + 18}
                    x2="232"
                    y2={y + 18}
                    stroke={active ? "#4F46E5" : "#CBD5E1"}
                    strokeWidth={active ? "3.2" : "1.5"}
                    className={active ? "wire-flow" : ""}
                  />
                </g>
              );
            })}

            <polygon points="234,24 318,60 318,188 234,224" fill="#F5F3FF" stroke="#6366F1" strokeWidth="2.2" />
            <line
              x1="234"
              y1={42 + src * 52}
              x2="318"
              y2="124"
              stroke="rgba(99, 102, 241, 0.45)"
              strokeWidth="3"
              strokeDasharray="5 4"
              className="wire-flow"
            />
            <text x="276" y="116" textAnchor="middle" fontFamily="IBM Plex Mono" fontSize="13.5" fontWeight="700" fill="#4338CA">
              4:1 MUX
            </text>
            <text x="276" y="138" textAnchor="middle" fontFamily="IBM Plex Mono" fontSize="11" fontWeight="600" fill="#0F172A">
              In[{src}] → Out
            </text>

            <line x1="276" y1="244" x2="276" y2="208" stroke="#4F46E5" strokeWidth="2.2" markerEnd="url(#muxArr)" />
            <text x="276" y="258" textAnchor="middle" fontFamily="IBM Plex Mono" fontSize="11.5" fontWeight="700" fill="#4338CA">
              src = {src.toString(2).padStart(2, "0")}
            </text>

            <line x1="318" y1="124" x2="380" y2="124" stroke="#4F46E5" strokeWidth="3.2" className="wire-flow" markerEnd="url(#muxArr)" />
            <rect x="386" y="96" width="104" height="56" rx="8" fill="#EEF2FF" stroke="#4F46E5" strokeWidth="1.8" />
            <text x="438" y="118" textAnchor="middle" fontFamily="IBM Plex Mono" fontSize="10.5" fontWeight="700" fill="#4338CA">
              OUT (SRC_A)
            </text>
            <text x="438" y="140" textAnchor="middle" fontFamily="IBM Plex Mono" fontSize="17" fontWeight="700" fill="#0F172A">
              {toBin4(selectedVal)}
            </text>
          </svg>
        </div>
      </div>
    );
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 10, flex: 1, minHeight: 0 }}>
      <div className="md-columns" style={{ gap: 16 }}>
        <div className="md-card" style={{ gap: 10 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <h3>What Does a 1:4 Demultiplexer Do?</h3>
            <button className="nav-btn" style={{ height: 30, fontSize: 12, padding: "0 10px" }} onClick={() => setAutoCycle((a) => !a)}>
              {autoCycle ? <Pause size={13} /> : <Play size={13} />}
              {autoCycle ? "Pause Auto" : "Auto-Play"}
            </button>
          </div>

          <ul className="md-list" style={{ fontSize: 14.5 }}>
            <li><strong>1-to-4 Distributor:</strong> Takes 1 global <code className="md-inline-code">write</code> signal and sends it to <strong>only 1 destination register</strong> (<code className="md-inline-code">EN0–EN3</code>).</li>
            <li><strong>Target Switch (<code className="md-inline-code">dst</code>):</strong> A 2-bit selector picks which register unlocks (<code className="md-inline-code">00=R0</code> to <code className="md-inline-code">11=R3</code>).</li>
            <li><strong>Safe Hold (<code className="md-inline-code">write = 0</code>):</strong> All 4 enable pins stay <code className="md-inline-code">0</code> so no register changes accidentally.</li>
          </ul>

          <div style={{ background: "#F8FAFC", border: "1px solid var(--border)", borderRadius: 8, padding: 12, display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10 }}>
            <div>
              <div className="notes-stat-label" style={{ marginBottom: 4 }}>DESTINATION (dst)</div>
              <div style={{ display: "flex", gap: 5 }}>
                {[0, 1, 2, 3].map((i) => (
                  <button key={i} className={`bit-btn green ${dst === i ? "active" : ""}`} onClick={() => { setAutoCycle(false); setDst(i); }}>
                    {i.toString(2).padStart(2, "0")} (R{i})
                  </button>
                ))}
              </div>
            </div>
            <div>
              <div className="notes-stat-label" style={{ marginBottom: 4 }}>WRITE ENABLE</div>
              <div style={{ display: "flex", gap: 5 }}>
                <button className={`bit-btn green ${write ? "active" : ""}`} onClick={() => { setAutoCycle(false); setWrite(true); }}>1</button>
                <button className={`bit-btn ${!write ? "active" : ""}`} onClick={() => { setAutoCycle(false); setWrite(false); }}>0</button>
              </div>
            </div>
          </div>

          <div className="callout-box" style={{ marginTop: "auto", fontSize: 13 }}>
            {write ? (
              <>Only <code className="md-inline-code">R{dst}</code> (<code className="md-inline-code">EN{dst}=1</code>) will load from <code className="md-inline-code">common_bus</code> on the next <code className="md-inline-code">clk ↑</code>.</>
            ) : (
              <>With <code className="md-inline-code">write = 0</code>, all <code className="md-inline-code">EN0–EN3 = 0</code> and all registers hold their old values.</>
            )}
          </div>
        </div>

        <div className="md-card" style={{ gap: 8 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <h3>Live 1:4 DEMUX Simulation</h3>
            <span className={write ? "pill-dst" : "pill-warn"}>
              {write ? `dst=${dst.toString(2).padStart(2, "0")} → EN${dst}=1` : "write=0 → ALL 0"}
            </span>
          </div>

          <svg viewBox="0 0 500 260" style={{ width: "100%", flex: 1 }}>
            <defs>
              <marker id="demuxArr" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
                <path d="M0,1 L7,4 L0,7 Z" fill="#059669" />
              </marker>
            </defs>

            <rect x="14" y="102" width="96" height="44" rx="6" fill={write ? "#ECFDF5" : "#F8FAFC"} stroke={write ? "#059669" : "#CBD5E1"} strokeWidth="1.6" />
            <text x="62" y="120" textAnchor="middle" fontFamily="IBM Plex Mono" fontSize="11" fontWeight="700" fill={write ? "#065F46" : "#64748B"}>
              write
            </text>
            <text x="62" y="138" textAnchor="middle" fontFamily="IBM Plex Mono" fontSize="15" fontWeight="700" fill={write ? "#0F172A" : "#64748B"}>
              {write ? "1" : "0"}
            </text>
            <line x1="110" y1="124" x2="180" y2="124" stroke={write ? "#059669" : "#CBD5E1"} strokeWidth={write ? "3" : "1.5"} className={write ? "wire-flow" : ""} />

            <polygon points="182,60 266,24 266,224 182,188" fill="#ECFDF5" stroke="#059669" strokeWidth="2.2" />
            {write && (
              <line
                x1="182"
                y1="124"
                x2="266"
                y2={42 + dst * 52}
                stroke="rgba(5, 150, 105, 0.45)"
                strokeWidth="3"
                strokeDasharray="5 4"
                className="wire-flow"
              />
            )}
            <text x="224" y="116" textAnchor="middle" fontFamily="IBM Plex Mono" fontSize="12.5" fontWeight="700" fill="#065F46">
              1:4 DEMUX
            </text>
            <text x="224" y="138" textAnchor="middle" fontFamily="IBM Plex Mono" fontSize="10.5" fontWeight="600" fill="#0F172A">
              Write En
            </text>

            <line x1="224" y1="244" x2="224" y2="208" stroke="#059669" strokeWidth="2.2" markerEnd="url(#demuxArr)" />
            <text x="224" y="258" textAnchor="middle" fontFamily="IBM Plex Mono" fontSize="11.5" fontWeight="700" fill="#065F46">
              dst = {dst.toString(2).padStart(2, "0")}
            </text>

            {[0, 1, 2, 3].map((i) => {
              const y = 24 + i * 52;
              const active = write && dst === i;
              return (
                <g key={i}>
                  <line
                    x1="266"
                    y1={y + 18}
                    x2="366"
                    y2={y + 18}
                    stroke={active ? "#059669" : "#CBD5E1"}
                    strokeWidth={active ? "3" : "1.5"}
                    className={active ? "wire-flow" : ""}
                  />
                  <rect
                    x="372"
                    y={y}
                    width="116"
                    height="36"
                    rx="6"
                    fill={active ? "#ECFDF5" : "#F8FAFC"}
                    stroke={active ? "#059669" : "#CBD5E1"}
                    strokeWidth={active ? "2" : "1.2"}
                  />
                  <text x="430" y={y + 22} textAnchor="middle" fontFamily="IBM Plex Mono" fontSize="12" fontWeight="700" fill={active ? "#065F46" : "#64748B"}>
                    EN{i} = {active ? "1 (LOAD)" : "0"}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      </div>

      <div className="contrib-banner">
        <strong>Contribution — ANILKUMAR (252U1R1221):</strong> Built and verified the 4:1 Source/Bus Multiplexers (<code className="code-chip">src</code>, <code className="code-chip">src_b</code>, <code className="code-chip">bus_sel</code>) and 1:4 Write-Enable Demultiplexer (<code className="code-chip">EN0–EN3</code>).
      </div>
    </div>
  );
}
