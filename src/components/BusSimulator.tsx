import { useState } from "react";
import { Play, RotateCcw, Zap } from "lucide-react";

const toBin4 = (n: number) => (n & 0xf).toString(2).padStart(4, "0");
const toHex1 = (n: number) => (n & 0xf).toString(16).toUpperCase();

interface BusSimulatorProps {
  compact?: boolean;
}

export function BusSimulator({ compact = false }: BusSimulatorProps) {
  const [regs, setRegs] = useState<[number, number, number, number]>([0, 0, 0, 0]);
  const [src, setSrc] = useState(0);
  const [srcB, setSrcB] = useState(1);
  const [dst, setDst] = useState(0);
  const [write, setWrite] = useState(true);
  const [busSel, setBusSel] = useState(1); // 0=Reg, 1=Ext, 2=ALU, 3=0000
  const [aluOp, setAluOp] = useState(0); // 0=ADD, 1=SUB, 2=AND, 3=XOR
  const [extData, setExtData] = useState(5);
  const [log, setLog] = useState("Ready — select inputs or click a quick preset, then pulse CLK.");

  const valA = regs[src];
  const valB = regs[srcB];

  let aluRaw = 0;
  let aluCarry = 0;
  if (aluOp === 0) {
    aluRaw = valA + valB;
    aluCarry = aluRaw >= 16 ? 1 : 0;
  } else if (aluOp === 1) {
    aluRaw = valA + ((~valB) & 0xf) + 1;
    aluCarry = aluRaw >= 16 ? 1 : 0;
  } else if (aluOp === 2) {
    aluRaw = valA & valB;
  } else {
    aluRaw = valA ^ valB;
  }
  const aluRes = aluRaw & 0xf;
  const aluZero = aluRes === 0 ? 1 : 0;

  const commonBus =
    busSel === 0 ? valA : busSel === 1 ? extData : busSel === 2 ? aluRes : 0;

  const pulseClock = () => {
    if (!write) {
      setLog(`CLK ↑ with write=0 → All registers hold (${regs.map(toBin4).join(", ")})`);
      return;
    }
    const next: [number, number, number, number] = [...regs] as [number, number, number, number];
    next[dst] = commonBus;
    setRegs(next);
    const modeName =
      busSel === 0
        ? `R${src}`
        : busSel === 1
        ? `external_data (${toBin4(extData)})`
        : busSel === 2
        ? `ALU(${["ADD", "SUB", "AND", "XOR"][aluOp]})`
        : "0000";
    setLog(`CLK ↑ → R${dst} <= ${modeName} = ${toBin4(commonBus)} (Hex ${toHex1(commonBus)})`);
  };

  const handleReset = () => {
    setRegs([0, 0, 0, 0]);
    setLog("Async Reset pressed → R0, R1, R2, R3 cleared to 0000.");
  };

  const applyPreset = (id: number) => {
    if (id === 1) {
      setBusSel(1);
      setExtData(5);
      setDst(0);
      setWrite(true);
      setLog("Preset 1: Load 0101 (5) into R0 — now click Pulse CLK ↑.");
    } else if (id === 2) {
      setBusSel(1);
      setExtData(3);
      setDst(1);
      setWrite(true);
      setLog("Preset 2: Load 0011 (3) into R1 — now click Pulse CLK ↑.");
    } else if (id === 3) {
      setBusSel(0);
      setSrc(0);
      setDst(2);
      setWrite(true);
      setLog("Preset 3: Transfer R2 <= R0 over common_bus — click Pulse CLK ↑.");
    } else if (id === 4) {
      setBusSel(2);
      setSrc(0);
      setSrcB(1);
      setAluOp(0);
      setDst(3);
      setWrite(true);
      setLog("Preset 4: ALU ADD (R3 <= R0 + R1) — click Pulse CLK ↑.");
    } else if (id === 5) {
      setBusSel(2);
      setSrc(0);
      setSrcB(2);
      setAluOp(1);
      setWrite(false);
      setLog("Preset 5: ALU SUB (R0 - R2) check Zero flag without overwriting.");
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: compact ? 10 : 12, height: "100%" }}>
      {/* Quick Presets */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: 6, alignItems: "center" }}>
        <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--color-text-secondary)", fontWeight: 600 }}>
          QUICK TESTS:
        </span>
        <button className="bit-btn" onClick={() => applyPreset(1)}>1. Load R0=5</button>
        <button className="bit-btn" onClick={() => applyPreset(2)}>2. Load R1=3</button>
        <button className="bit-btn" onClick={() => applyPreset(3)}>3. R2 ← R0</button>
        <button className="bit-btn" onClick={() => applyPreset(4)}>4. R3 ← R0+R1</button>
        <button className="bit-btn" onClick={() => applyPreset(5)}>5. R0-R2 (Zero)</button>
      </div>

      <div className="md-columns" style={{ gap: 12 }}>
        {/* Left: Controls */}
        <div className="md-card" style={{ padding: 12, gap: 9 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <h3>Control Signals</h3>
            <div style={{ display: "flex", gap: 6 }}>
              <button className="bar-btn primary mono-btn" style={{ height: 30 }} onClick={pulseClock}>
                <Zap size={13} /> Pulse CLK ↑
              </button>
              <button className="bar-btn mono-btn" style={{ height: 30, border: "1px solid var(--color-border)" }} onClick={handleReset}>
                <RotateCcw size={13} /> Reset
              </button>
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
            <div>
              <div className="notes-stat-label" style={{ marginBottom: 4 }}>bus_sel (Mode)</div>
              <div style={{ display: "flex", gap: 4 }}>
                {[
                  { v: 0, lbl: "00 Reg" },
                  { v: 1, lbl: "01 Ext" },
                  { v: 2, lbl: "10 ALU" },
                  { v: 3, lbl: "11 0" },
                ].map((o) => (
                  <button key={o.v} className={`bit-btn ${busSel === o.v ? "active" : ""}`} onClick={() => setBusSel(o.v)}>
                    {o.lbl}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="notes-stat-label" style={{ marginBottom: 4 }}>write Enable</div>
              <div style={{ display: "flex", gap: 4 }}>
                <button className={`bit-btn green ${write ? "active" : ""}`} onClick={() => setWrite(true)}>
                  1 (Load)
                </button>
                <button className={`bit-btn ${!write ? "active" : ""}`} onClick={() => setWrite(false)}>
                  0 (Hold)
                </button>
              </div>
            </div>

            <div>
              <div className="notes-stat-label" style={{ marginBottom: 4 }}>src (Reg / ALU A)</div>
              <div style={{ display: "flex", gap: 4 }}>
                {[0, 1, 2, 3].map((i) => (
                  <button key={i} className={`bit-btn ${src === i ? "active" : ""}`} onClick={() => setSrc(i)}>
                    R{i}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="notes-stat-label" style={{ marginBottom: 4 }}>dst (Target Reg)</div>
              <div style={{ display: "flex", gap: 4 }}>
                {[0, 1, 2, 3].map((i) => (
                  <button key={i} className={`bit-btn green ${dst === i ? "active" : ""}`} onClick={() => setDst(i)}>
                    R{i}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="notes-stat-label" style={{ marginBottom: 4 }}>src_b (ALU B)</div>
              <div style={{ display: "flex", gap: 4 }}>
                {[0, 1, 2, 3].map((i) => (
                  <button key={i} className={`bit-btn ${srcB === i ? "active" : ""}`} onClick={() => setSrcB(i)}>
                    R{i}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="notes-stat-label" style={{ marginBottom: 4 }}>alu_op</div>
              <div style={{ display: "flex", gap: 4 }}>
                {["ADD", "SUB", "AND", "XOR"].map((op, i) => (
                  <button key={op} className={`bit-btn ${aluOp === i ? "active" : ""}`} onClick={() => setAluOp(i)}>
                    {op}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div>
            <div className="notes-stat-label" style={{ marginBottom: 4 }}>
              external_data: <span style={{ color: "var(--color-accent)" }}>{toBin4(extData)} (Dec {extData}, Hex {toHex1(extData)})</span>
            </div>
            <div style={{ display: "flex", gap: 4, alignItems: "center" }}>
              {[3, 2, 1, 0].map((bit) => {
                const isOn = ((extData >> bit) & 1) === 1;
                return (
                  <button
                    key={bit}
                    className={`bit-btn ${isOn ? "active" : ""}`}
                    onClick={() => setExtData((v) => v ^ (1 << bit))}
                  >
                    {isOn ? "1" : "0"}
                  </button>
                );
              })}
              <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--color-text-secondary)", marginLeft: 6 }}>
                (Click bits to toggle)
              </span>
            </div>
          </div>
        </div>

        {/* Right: Registers, Common Bus & Flags */}
        <div className="md-card" style={{ padding: 12, gap: 10 }}>
          <h3>Live Registers, Common Bus & Flags</h3>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8 }}>
            {regs.map((val, i) => {
              const isSrc = src === i && (busSel === 0 || busSel === 2);
              const isDst = write && dst === i;
              return (
                <div
                  key={i}
                  style={{
                    border: `1.5px solid ${isDst ? "var(--color-dst-border)" : isSrc ? "var(--color-src-border)" : "var(--color-border)"}`,
                    background: isDst ? "var(--color-dst-bg)" : isSrc ? "var(--color-src-bg)" : "var(--color-bg-slide)",
                    borderRadius: 8,
                    padding: "8px 10px",
                    textAlign: "center",
                  }}
                >
                  <div style={{ fontFamily: "var(--font-mono)", fontSize: 11, fontWeight: 700, color: "var(--color-text-secondary)" }}>
                    R{i} {isDst ? "• DST" : isSrc ? "• SRC" : ""}
                  </div>
                  <div style={{ fontFamily: "var(--font-mono)", fontSize: 18, fontWeight: 700, marginTop: 3 }}>
                    {toBin4(val)}
                  </div>
                  <div style={{ fontFamily: "var(--font-mono)", fontSize: 10.5, color: "var(--color-text-secondary)" }}>
                    Hex {toHex1(val)} • Dec {val}
                  </div>
                </div>
              );
            })}
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1.3fr 0.7fr 0.7fr",
              gap: 8,
              alignItems: "stretch",
            }}
          >
            <div style={{ background: "var(--color-accent-soft)", border: "1px solid var(--color-accent-border)", borderRadius: 8, padding: "10px 12px" }}>
              <div style={{ fontFamily: "var(--font-mono)", fontSize: 10.5, fontWeight: 700, color: "var(--color-accent)" }}>
                COMMON_BUS [3:0]
              </div>
              <div style={{ fontFamily: "var(--font-mono)", fontSize: 22, fontWeight: 700, color: "var(--color-text-primary)", marginTop: 2 }}>
                {toBin4(commonBus)}
              </div>
              <div style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--color-text-secondary)" }}>
                Source: {["R" + src, "External", "ALU (" + ["ADD", "SUB", "AND", "XOR"][aluOp] + ")", "0000"][busSel]}
              </div>
            </div>

            <div style={{ background: "#FFF1F2", border: "1px solid #FECDD3", borderRadius: 8, padding: "10px 12px", textAlign: "center" }}>
              <div style={{ fontFamily: "var(--font-mono)", fontSize: 10.5, fontWeight: 700, color: "#B91C1C" }}>BUS HEX</div>
              <div style={{ fontFamily: "var(--font-mono)", fontSize: 26, fontWeight: 700, color: "#DC2626" }}>
                {toHex1(commonBus)}
              </div>
            </div>

            <div style={{ background: "var(--color-surface-muted)", border: "1px solid var(--color-border)", borderRadius: 8, padding: "10px 12px", display: "flex", flexDirection: "column", justifyContent: "center", gap: 4 }}>
              <div style={{ fontFamily: "var(--font-mono)", fontSize: 11.5 }}>
                Carry: <strong style={{ color: aluCarry ? "var(--color-warn-text)" : "inherit" }}>{aluCarry}</strong>
              </div>
              <div style={{ fontFamily: "var(--font-mono)", fontSize: 11.5 }}>
                Zero: <strong style={{ color: aluZero ? "var(--color-dst-text)" : "inherit" }}>{aluZero}</strong>
              </div>
            </div>
          </div>

          <div className="callout-box" style={{ display: "flex", alignItems: "center", gap: 8, marginTop: "auto" }}>
            <Play size={14} color="#1D4ED8" />
            <span style={{ fontFamily: "var(--font-mono)", fontSize: 11.5 }}>{log}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
