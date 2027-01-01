import { useState } from "react";
import { GROUP_MEMBERS } from "../data/presentationData";
import { ArchitecturePipelineSvg, HeroSchematicSvg } from "./Diagrams";
import { RegisterSim } from "./RegisterSim";
import { MuxSim } from "./MuxSim";
import { CommonBusFlowSim } from "./CommonBusFlowSim";
import { AluPipelineSim } from "./AluPipelineSim";

export function SlideBodyContent({ slideIndex }: { slideIndex: number }) {
  const [diagramTab, setDiagramTab] = useState<"5part" | "core">("5part");

  // Slide 01: Title Slide
  if (slideIndex === 0) {
    return (
      <div style={{ display: "grid", gridTemplateColumns: "1.15fr 0.85fr", gap: 28, alignItems: "center", flex: 1 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ fontSize: 13.5, fontWeight: 700, color: "var(--emerald)", textTransform: "uppercase", letterSpacing: "0.06em" }}>
            Computer Organization &amp; Architecture (COA) • Topic #4
          </div>
          <h1 style={{ fontSize: 40, fontWeight: 800, lineHeight: 1.12, color: "var(--ink)" }}>
            4-Bit Register Transfer, Common Bus &amp; ALU System
          </h1>
          <p style={{ fontSize: 16.5, lineHeight: 1.5, color: "var(--ink-secondary)" }}>
            Design, CircuitVerse Simulation, and Verilog HDL Implementation of a Shared Common Bus Architecture
          </p>

          <div className="box" style={{ padding: "14px 16px", gap: 8 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <h2 style={{ fontSize: 15.5 }}>Learning Group: LG-1</h2>
              <span style={{ fontSize: 12.5, fontWeight: 600, color: "var(--ink-muted)" }}>5 Members</span>
            </div>
            <table className="simple-table" style={{ fontSize: 13.5 }}>
              <thead>
                <tr>
                  <th style={{ padding: "8px 10px" }}>Student Name</th>
                  <th style={{ padding: "8px 10px" }}>Roll Number</th>
                  <th style={{ padding: "8px 10px" }}>Assigned Subsystem</th>
                </tr>
              </thead>
              <tbody>
                {GROUP_MEMBERS.map((m) => (
                  <tr key={m.roll}>
                    <td style={{ padding: "7px 10px" }}><strong>{m.name}</strong></td>
                    <td style={{ padding: "7px 10px" }}>{m.roll}</td>
                    <td style={{ padding: "7px 10px" }}>{m.part}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="box" style={{ height: "100%", justifyContent: "center" }}>
          <h3 style={{ textAlign: "center" }}>Common Bus Block Overview</h3>
          <HeroSchematicSvg />
        </div>
      </div>
    );
  }

  // Slide 02: Why Do We Need a Common Bus?
  if (slideIndex === 1) {
    return (
      <div className="grid-2">
        <div className="box anim-1">
          <h2>What is the Problem?</h2>
          <ul className="simple-list">
            <li>Inside a CPU, registers (<code className="code-chip">R0, R1, R2, R3</code>) store small 4-bit numbers and copy data to each other.</li>
            <li>If we connect every register directly to every other register, we need <strong>12 separate paths (48 wires)</strong> just for 4 registers!</li>
            <li>With 16 registers, it becomes <strong>240 paths</strong> — way too messy and expensive.</li>
          </ul>
          <div className="note-banner" style={{ marginTop: "auto" }}>
            <strong>Our Solution:</strong> All 4 registers share <strong>one Common Bus</strong>. Only one register speaks at a time, and only one register listens!
          </div>
        </div>

        <div className="box anim-2" style={{ justifyContent: "space-between" }}>
          <h2 style={{ textAlign: "center" }}>Direct Wires vs. Shared Common Bus</h2>
          <svg viewBox="0 0 500 320" style={{ width: "100%", flex: 1 }}>
            <rect x="14" y="14" width="218" height="292" rx="8" fill="#FEF2F2" stroke="#FCA5A5" />
            <text x="123" y="38" textAnchor="middle" fontFamily="Inter" fontSize="13" fontWeight="700" fill="#B91C1C">
              WITHOUT COMMON BUS
            </text>
            <text x="123" y="55" textAnchor="middle" fontFamily="Inter" fontSize="11.5" fill="#DC2626">
              12 Separate Paths (Too Messy!)
            </text>
            {[
              [65, 115],
              [180, 115],
              [65, 240],
              [180, 240],
            ].map(([x1, y1], i, arr) =>
              arr.map(([x2, y2], j) =>
                i < j ? (
                  <line key={`${i}-${j}`} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#EF4444" strokeWidth="2" className="wire-flow" />
                ) : null
              )
            )}
            {[
              [42, 95, "R0"],
              [158, 95, "R1"],
              [42, 222, "R2"],
              [158, 222, "R3"],
            ].map(([rx, ry, lbl]) => (
              <g key={String(lbl)}>
                <rect x={Number(rx)} y={Number(ry)} width="48" height="36" rx="6" fill="#FFFFFF" stroke="#DC2626" strokeWidth="1.8" />
                <text x={Number(rx) + 24} y={Number(ry) + 23} textAnchor="middle" fontFamily="IBM Plex Mono" fontSize="13" fontWeight="700" fill="#991B1B">
                  {lbl}
                </text>
              </g>
            ))}

            <rect x="256" y="14" width="230" height="292" rx="8" fill="#ECFDF5" stroke="#6EE7B7" />
            <text x="371" y="38" textAnchor="middle" fontFamily="Inter" fontSize="13" fontWeight="700" fill="#065F46">
              WITH COMMON BUS
            </text>
            <text x="371" y="55" textAnchor="middle" fontFamily="Inter" fontSize="11.5" fill="#047857">
              Only 1 Shared Bus (Clean!)
            </text>
            {["R0", "R1", "R2", "R3"].map((lbl, idx) => {
              const bx = 274 + idx * 50;
              return (
                <g key={lbl}>
                  <rect x={bx} y="92" width="40" height="34" rx="5" fill="#FFFFFF" stroke="#059669" strokeWidth="1.8" />
                  <text x={bx + 20} y="114" textAnchor="middle" fontFamily="IBM Plex Mono" fontSize="12" fontWeight="700" fill="#065F46">
                    {lbl}
                  </text>
                  <line x1={bx + 20} y1="126" x2={bx + 20} y2="220" stroke="#4F46E5" strokeWidth="2.4" className="wire-flow" />
                </g>
              );
            })}
            <rect x="272" y="220" width="198" height="36" rx="6" fill="#059669" stroke="#047857" strokeWidth="1.6" />
            <text x="371" y="243" textAnchor="middle" fontFamily="IBM Plex Mono" fontSize="12" fontWeight="700" fill="#FFFFFF">
              1 SHARED COMMON BUS
            </text>
          </svg>
        </div>
      </div>
    );
  }

  // Slide 03: Project Objectives
  if (slideIndex === 2) {
    const goals = [
      { cls: "anim-1", accent: "", title: "1. Share One 4-Bit Bus", desc: "Connect four 4-bit registers (R0, R1, R2, R3) using a single shared wire highway instead of messy point-to-point wires." },
      { cls: "anim-2", accent: "accent-teal", title: "2. Copy Data Between Registers", desc: "Move data from any source register to any target register (for example, R2 ← R0) in just one clock tick." },
      { cls: "anim-3", accent: "accent-green", title: "3. Load New Data & Reset", desc: "Type a 4-bit number from outside to load any register, and use one Reset button to clear all registers back to 0000." },
      { cls: "anim-4", accent: "accent-amber", title: "4. Do Math & Logic (4-Bit ALU)", desc: "Add, subtract, AND, and XOR any two registers using our ALU and display the answer in both Binary and Hex." },
    ];
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 16, flex: 1 }}>
        <div className="grid-2" style={{ flex: 1 }}>
          {goals.map((g) => (
            <div key={g.title} className={`box ${g.accent} ${g.cls}`} style={{ justifyContent: "center", gap: 14 }}>
              <h2 style={{ fontSize: 22 }}>{g.title}</h2>
              <p style={{ fontSize: 17.5, lineHeight: 1.6 }}>{g.desc}</p>
            </div>
          ))}
        </div>
        <div className="note-banner anim-4">
          <strong>Main Goal:</strong> Show clearly how real CPU hardware moves numbers between registers using simple digital building blocks.
        </div>
      </div>
    );
  }

  // Slide 04: How a Common Bus Transfers Data
  if (slideIndex === 3) {
    return <CommonBusFlowSim />;
  }

  // Slide 05: 4-Bit Register Part 1 (Internal D Flip-Flop Structure) — Chathwik
  if (slideIndex === 4) {
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 12, flex: 1, minHeight: 0 }}>
        <div className="grid-2" style={{ flex: 1, minHeight: 0 }}>
          <div className="box anim-1" style={{ justifyContent: "space-between", padding: "18px 22px" }}>
            <h2>Inside Our REG_4BIT SubCircuit</h2>
            <ul className="simple-list" style={{ fontSize: 15.5, gap: 10 }}>
              <li><strong>4 D Flip-Flops Together:</strong> Each flip-flop saves <strong>1 bit</strong> (<code className="code-chip">D3..D0</code> → <code className="code-chip">Q3..Q0</code>), so together they store one 4-bit number.</li>
              <li><strong>Shared Clock (<code className="code-chip">CLK ↑</code>):</strong> All 4 flip-flops update at the exact same rising edge (<code className="code-chip">0 → 1</code>).</li>
              <li><strong>Write Enable (<code className="code-chip">EN</code>):</strong> A 2:1 mux inside selects new input <code className="code-chip">D</code> when <code className="code-chip">EN = 1</code>, or feeds <code className="code-chip">Q</code> back when <code className="code-chip">EN = 0</code>.</li>
              <li><strong>Master Reset (<code className="code-chip">RST</code>):</strong> Clears all 4 flip-flops back to <code className="code-chip">0000</code> immediately.</li>
            </ul>
            <table className="simple-table compact" style={{ fontSize: 13 }}>
              <thead>
                <tr>
                  <th>RST</th>
                  <th>EN</th>
                  <th>CLK</th>
                  <th>Register Action</th>
                </tr>
              </thead>
              <tbody>
                <tr><td><code className="code-chip">1</code></td><td><code className="code-chip">X</code></td><td><code className="code-chip">X</code></td><td><strong>Reset:</strong> Clear <code className="code-chip">Q ← 0000</code></td></tr>
                <tr><td><code className="code-chip">0</code></td><td><code className="code-chip">0</code></td><td><code className="code-chip">↑</code></td><td><strong>Hold:</strong> Keep old value <code className="code-chip">Q</code></td></tr>
                <tr><td><code className="code-chip">0</code></td><td><code className="code-chip">1</code></td><td><code className="code-chip">↑</code></td><td><strong>Load:</strong> Save new input <code className="code-chip">Q ← D</code></td></tr>
              </tbody>
            </table>
          </div>

          <div className="box accent-teal anim-2" style={{ justifyContent: "space-between", padding: "18px 22px" }}>
            <h2>4 Parallel D Flip-Flops (R0–R3 Bank)</h2>
            <svg viewBox="0 0 500 285" style={{ width: "100%", flex: 1 }}>
              <defs>
                <marker id="dffArr" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
                  <path d="M0,1 L6,3.5 L0,6 Z" fill="#4F46E5" />
                </marker>
                <marker id="dffGreen" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
                  <path d="M0,1 L6,3.5 L0,6 Z" fill="#059669" />
                </marker>
              </defs>

              <rect x="118" y="10" width="264" height="242" rx="10" fill="#F8FAFC" stroke="#94A3B8" strokeDasharray="6 4" strokeWidth="1.5" />
              <text x="250" y="30" textAnchor="middle" fontFamily="IBM Plex Mono" fontSize="11.5" fontWeight="700" fill="#475569">
                SUBCIRCUIT: REG_4BIT
              </text>

              {[3, 2, 1, 0].map((bit, idx) => {
                const y = 44 + idx * 50;
                return (
                  <g key={bit}>
                    <rect x="16" y={y + 6} width="54" height="26" rx="5" fill="#EEF2FF" stroke="#818CF8" />
                    <text x="43" y={y + 23} textAnchor="middle" fontFamily="IBM Plex Mono" fontSize="11.5" fontWeight="700" fill="#3730A3">
                      D{bit}
                    </text>
                    <line x1="70" y1={y + 19} x2="178" y2={y + 19} stroke="#4F46E5" strokeWidth="2.2" className="wire-flow" markerEnd="url(#dffArr)" />

                    <rect x="184" y={y + 2} width="132" height="34" rx="6" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.6" />
                    <text x="250" y={y + 23} textAnchor="middle" fontFamily="IBM Plex Mono" fontSize="11.5" fontWeight="700" fill="#0F172A">
                      D-FF Bit {bit}
                    </text>

                    <line x1="316" y1={y + 19} x2="424" y2={y + 19} stroke="#059669" strokeWidth="2.2" className="wire-flow" markerEnd="url(#dffGreen)" />
                    <rect x="430" y={y + 6} width="54" height="26" rx="5" fill="#ECFDF5" stroke="#6EE7B7" />
                    <text x="457" y={y + 23} textAnchor="middle" fontFamily="IBM Plex Mono" fontSize="11.5" fontWeight="700" fill="#065F46">
                      Q{bit}
                    </text>
                  </g>
                );
              })}

              <rect x="132" y="258" width="72" height="22" rx="5" fill="#ECFDF5" stroke="#6EE7B7" />
              <text x="168" y="273" textAnchor="middle" fontFamily="IBM Plex Mono" fontSize="10.5" fontWeight="700" fill="#065F46">EN</text>
              <rect x="214" y="258" width="72" height="22" rx="5" fill="#EEF2FF" stroke="#818CF8" />
              <text x="250" y="273" textAnchor="middle" fontFamily="IBM Plex Mono" fontSize="10.5" fontWeight="700" fill="#3730A3">CLK ↑</text>
              <rect x="296" y="258" width="72" height="22" rx="5" fill="#FEF2F2" stroke="#FCA5A5" />
              <text x="332" y="273" textAnchor="middle" fontFamily="IBM Plex Mono" fontSize="10.5" fontWeight="700" fill="#B91C1C">RST</text>
            </svg>
            <p style={{ fontSize: 13.5, textAlign: "center", color: "var(--ink-secondary)" }}>
              Reused 4 times cleanly in CircuitVerse for <strong>R0, R1, R2, and R3</strong>.
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Slide 06: 4-Bit Register Part 2 (Live Simulator) — Chathwik
  if (slideIndex === 5) {
    return <RegisterSim />;
  }

  // Slide 07: How a 4:1 Multiplexer Works (Picks Source) — Anilkumar
  if (slideIndex === 6) {
    return <MuxSim mode="mux" />;
  }

  // Slide 08: How a 1:4 Demultiplexer Works (Enables Target) — Anilkumar
  if (slideIndex === 7) {
    return <MuxSim mode="demux" />;
  }

  // Slide 09: How Our 4-Bit ALU Works — Lokesh
  if (slideIndex === 8) {
    return <AluPipelineSim />;
  }

  // Slide 10: System Architecture (5-Part Circuit) — Lokesh
  if (slideIndex === 9) {
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 12, flex: 1, minHeight: 0 }}>
        <div className="box anim-1" style={{ flex: 1.05, justifyContent: "center", padding: "14px 20px" }}>
          <h2>How All 5 Parts Connect Together</h2>
          <ArchitecturePipelineSvg />
        </div>

        <div className="grid-2" style={{ flex: 0.9 }}>
          <div className="box accent-teal anim-2" style={{ padding: "14px 20px", gap: 8 }}>
            <h3>Where Data Flows (4-Bit Wires)</h3>
            <ul className="simple-list" style={{ fontSize: 14.5, gap: 6 }}>
              <li><code className="code-chip">R0–R3</code> send their saved 4-bit numbers into the two MUXes.</li>
              <li>The <code className="code-chip">ALU</code> computes the math/logic answer (<code className="code-chip">ALU_RES</code>).</li>
              <li><code className="code-chip">Bus Mode Mux</code> puts the final data on <code className="code-chip">common_bus</code> and loops back to <code className="code-chip">R0–R3</code>.</li>
            </ul>
          </div>
          <div className="box accent-green anim-3" style={{ padding: "14px 20px", gap: 8 }}>
            <h3>How Control Signals Steer Everything</h3>
            <ul className="simple-list" style={{ fontSize: 14.5, gap: 6 }}>
              <li><code className="code-chip">src</code> &amp; <code className="code-chip">src_b</code> choose which registers we read.</li>
              <li><code className="code-chip">dst</code> &amp; <code className="code-chip">write</code> choose which single register saves the data.</li>
              <li><code className="code-chip">clk</code> triggers the save; <code className="code-chip">reset</code> clears all registers to <code className="code-chip">0000</code>.</li>
            </ul>
          </div>
        </div>
      </div>
    );
  }

  // Slide 11: Components Used in Our Project — Lokesh
  if (slideIndex === 10) {
    const rows = [
      ["REG_4BIT (SubCircuit)", "4", "4-bit", "Saves a 4-bit number (R0–R3) when Enable = 1 and Clock ticks."],
      ["ALU_4BIT (SubCircuit)", "1", "4-bit", "Calculates ADD, SUB, AND, XOR and checks Carry and Zero flags."],
      ["4:1 Multiplexer (MUX)", "3", "4-bit", "Picks 1 input out of 4 (used for Src A, Src B, and Bus Mode)."],
      ["1:4 Demultiplexer", "1", "1-bit", "Turns ON only 1 register's Enable pin (EN0–EN3) at a time."],
      ["Clock & Reset Button", "1 + 1", "1-bit", "Clock pulses save data; Reset clears all 4 registers to 0000."],
      ["Hex & Binary Displays", "1 + 7", "4/1-bit", "Shows the current bus number in Hex (0–F) and Binary (0000–1111)."],
      ["Tunnels", "30", "1/2/4-bit", "Connects Parts 1–5 wirelessly by name so the circuit stays neat."],
    ];
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 12, flex: 1, minHeight: 0 }}>
        <div style={{ flex: 1, display: "flex", minHeight: 0 }} className="anim-1">
          <table className="simple-table fill-table compact" style={{ fontSize: 14 }}>
          <thead>
            <tr>
              <th>Component Name</th>
              <th>Qty</th>
              <th>Bits</th>
              <th>Simple Job in Our Circuit</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r[0]}>
                <td><strong>{r[0]}</strong></td>
                <td>{r[1]}</td>
                <td>{r[2]}</td>
                <td>{r[3]}</td>
              </tr>
            ))}
          </tbody>
          </table>
        </div>
        <div className="contrib-banner anim-2">
          <strong>Contribution — LOKESH (252U1R1217):</strong> Built the 4-bit ALU (<code className="code-chip">ALU_4BIT</code>), integrated MUXes &amp; Hex/Binary displays, and verified tunnel wiring.
        </div>
      </div>
    );
  }

  // Slide 12: Complete CircuitVerse Circuit Diagram — Shishira
  if (slideIndex === 11) {
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 10, flex: 1, minHeight: 0 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div className="tab-row">
            <button className={`tab-btn ${diagramTab === "5part" ? "active" : ""}`} onClick={() => setDiagramTab("5part")}>
              5-Part Modular Circuit (All 5 Members)
            </button>
            <button className={`tab-btn ${diagramTab === "core" ? "active" : ""}`} onClick={() => setDiagramTab("core")}>
              Core Direct-Wired Common Bus
            </button>
          </div>
          <span style={{ fontSize: 13, color: "var(--ink-muted)", fontWeight: 600 }}>
            Built &amp; Tested in CircuitVerse
          </span>
        </div>

        <div className="box anim-1" style={{ flex: 1, minHeight: 0, alignItems: "center", justifyContent: "center", background: "#FFFFFF", padding: 10, overflow: "hidden" }}>
          <img
            src={diagramTab === "5part" ? "/circuit-5part.png" : "/circuit-core.png"}
            alt="Complete CircuitVerse Circuit Diagram"
            style={{ maxWidth: "100%", maxHeight: "100%", objectFit: "contain", border: "1px solid var(--border)", borderRadius: 6 }}
          />
        </div>
      </div>
    );
  }

  // Slide 13: Control Signals & Simple Truth Tables — Shishira
  if (slideIndex === 12) {
    return (
      <div className="grid-2">
        <div style={{ display: "flex", flexDirection: "column", gap: 10, height: "100%", minHeight: 0 }} className="anim-1">
          <div style={{ flex: 1, display: "flex", minHeight: 0 }}>
            <table className="simple-table fill-table compact" style={{ fontSize: 13.5 }}>
            <thead>
              <tr>
                <th>bus_sel</th>
                <th>What Goes on Bus</th>
                <th>alu_op</th>
                <th>ALU Math</th>
              </tr>
            </thead>
            <tbody>
              <tr><td><code className="code-chip">00</code></td><td>Copy Register <code className="code-chip">R[src]</code></td><td><code className="code-chip">00</code></td><td>Add (<code className="code-chip">A + B</code>)</td></tr>
              <tr><td><code className="code-chip">01</code></td><td>External Input (<code className="code-chip">external_data</code>)</td><td><code className="code-chip">01</code></td><td>Subtract (<code className="code-chip">A - B</code>)</td></tr>
              <tr><td><code className="code-chip">10</code></td><td>ALU Answer (<code className="code-chip">ALU_RES</code>)</td><td><code className="code-chip">10</code></td><td>AND (<code className="code-chip">A &amp; B</code>)</td></tr>
              <tr><td><code className="code-chip">11</code></td><td>Zero (<code className="code-chip">0000</code>)</td><td><code className="code-chip">11</code></td><td>XOR (<code className="code-chip">A ^ B</code>)</td></tr>
            </tbody>
            </table>
          </div>

          <div style={{ flex: 1.15, display: "flex", minHeight: 0 }}>
            <table className="simple-table fill-table compact" style={{ fontSize: 13.5 }}>
            <thead>
              <tr>
                <th>write</th>
                <th>dst</th>
                <th>Active Pin</th>
                <th>What Saves on Clock ↑</th>
              </tr>
            </thead>
            <tbody>
              <tr><td><code className="code-chip">0</code></td><td><code className="code-chip">XX</code></td><td>None (<code className="code-chip">0000</code>)</td><td>All registers keep old data</td></tr>
              <tr><td><code className="code-chip">1</code></td><td><code className="code-chip">00</code></td><td><code className="code-chip">EN0 = 1</code></td><td><code className="code-chip">R0</code> saves the bus value</td></tr>
              <tr><td><code className="code-chip">1</code></td><td><code className="code-chip">01</code></td><td><code className="code-chip">EN1 = 1</code></td><td><code className="code-chip">R1</code> saves the bus value</td></tr>
              <tr><td><code className="code-chip">1</code></td><td><code className="code-chip">10</code></td><td><code className="code-chip">EN2 = 1</code></td><td><code className="code-chip">R2</code> saves the bus value</td></tr>
              <tr><td><code className="code-chip">1</code></td><td><code className="code-chip">11</code></td><td><code className="code-chip">EN3 = 1</code></td><td><code className="code-chip">R3</code> saves the bus value</td></tr>
            </tbody>
            </table>
          </div>
        </div>

        <div className="box accent-teal anim-2" style={{ padding: "16px 22px", gap: 10 }}>
          <h2>4 Easy Steps to Run Any Operation</h2>
          <ol className="simple-list" style={{ fontSize: 15, gap: 8 }}>
            <li><strong>Pick What to Send:</strong> Choose <code className="code-chip">bus_sel</code> (external input, register copy, or ALU answer).</li>
            <li><strong>Check the Bus:</strong> Look at <code className="code-chip">common_bus</code> and <code className="code-chip">BUS (HEX)</code> to confirm the number.</li>
            <li><strong>Pick Where to Save:</strong> Set <code className="code-chip">dst</code> (<code className="code-chip">00–11</code>) and turn <code className="code-chip">write = 1</code>.</li>
            <li><strong>Pulse Clock:</strong> Click <code className="code-chip">clk</code> (<code className="code-chip">0 → 1</code>) — the target register saves the number!</li>
          </ol>
          <div className="note-banner" style={{ padding: "10px 14px", fontSize: 14 }}>
            In Verilog, the bus uses <code className="code-chip">always @(*)</code> (instant), and register saving uses <code className="code-chip">always @(posedge clk)</code>.
          </div>
        </div>
      </div>
    );
  }

  // Slide 14: Real-World Uses, Limits & Future Upgrades — Shishira
  if (slideIndex === 13) {
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 12, flex: 1, minHeight: 0 }}>
        <div className="box anim-1" style={{ flex: 0.95, justifyContent: "space-evenly", padding: "16px 22px" }}>
          <h2>Where Is This Used in Real Life?</h2>
          <div className="grid-3">
            <div>
              <h3>Inside Real CPUs</h3>
              <p style={{ fontSize: 14.5, lineHeight: 1.5, marginTop: 4 }}>
                Processors (like Intel, AMD, ARM) use shared internal buses to move numbers between CPU registers and the ALU.
              </p>
            </div>
            <div>
              <h3>Microcontrollers</h3>
              <p style={{ fontSize: 14.5, lineHeight: 1.5, marginTop: 4 }}>
                Devices like Arduino/ARM chips use shared buses to connect memory, timers, and pins without extra wires.
              </p>
            </div>
            <div>
              <h3>Digital Calculators</h3>
              <p style={{ fontSize: 14.5, lineHeight: 1.5, marginTop: 4 }}>
                Keypad numbers load into registers, go through the ALU for math, and display on 7-segment LEDs just like our Hex display.
              </p>
            </div>
          </div>
        </div>

        <div className="grid-2" style={{ flex: 0.95 }}>
          <div className="box accent-amber anim-2" style={{ padding: "14px 20px", gap: 8 }}>
            <h2>Current Limitations</h2>
            <ul className="simple-list" style={{ fontSize: 15, gap: 6 }}>
              <li>Works with <strong>4-bit numbers</strong> (0 to 15) right now.</li>
              <li>Moves <strong>one number at a time</strong> on the single bus.</li>
              <li>We click the control switches manually instead of reading a stored program.</li>
            </ul>
          </div>
          <div className="box accent-green anim-3" style={{ padding: "14px 20px", gap: 8 }}>
            <h2>Future Improvements</h2>
            <ul className="simple-list" style={{ fontSize: 15, gap: 6 }}>
              <li>Upgrade registers, bus, and ALU from <strong>4-bit to 8-bit or 16-bit</strong>.</li>
              <li>Add <strong>RAM memory and a Program Counter</strong> to turn this into an 8-Bit Mini CPU!</li>
              <li>Add Shift Left / Shift Right operations inside the ALU.</li>
            </ul>
          </div>
        </div>

        <div className="contrib-banner anim-3">
          <strong>Contribution — SHISHIRA (252U1R1218):</strong> Documented truth tables, real-world CPU applications, project limitations, and presentation deliverables for <strong>LG-1</strong>.
        </div>
      </div>
    );
  }

  // Slide 14: Conclusion, References & Thank You — Shishira
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16, flex: 1 }}>
      <div className="grid-2" style={{ flex: 1.15 }}>
        <div className="box accent-green anim-1">
          <h2>Conclusion</h2>
          <ul className="simple-list" style={{ fontSize: 16.5 }}>
            <li>We successfully built a working <strong>4-Bit Register Transfer, Common Bus &amp; ALU System</strong> in CircuitVerse and Verilog.</li>
            <li>Sharing one common bus with MUXes and a Demux saves wires and prevents data clashes.</li>
            <li>All 5 group members contributed clear, working hardware parts verified in CircuitVerse.</li>
          </ul>
        </div>
        <div className="box accent-teal anim-2">
          <h2>References</h2>
          <ul className="simple-list" style={{ fontSize: 16.5 }}>
            <li><strong>Book:</strong> M. Morris Mano, <em>Computer System Architecture</em>, 3rd Ed., Chapter 4 (Register Transfer &amp; Microoperations).</li>
            <li><strong>Tool:</strong> CircuitVerse Digital Logic Simulator (<code className="code-chip">circuitverse.org/simulator</code>).</li>
            <li><strong>Files:</strong> <code className="code-chip">Register_Transfer_Common_Bus_Complete_And_Solo.cv</code> &amp; <code className="code-chip">Register_Transfer_Common_Bus.v</code>.</li>
          </ul>
        </div>
      </div>

      <div className="box anim-3" style={{ flex: 0.75, background: "linear-gradient(135deg, #ECFDF5 0%, #EEF2FF 100%)", borderColor: "#A7F3D0", alignItems: "center", justifyContent: "center", textAlign: "center" }}>
        <h2 style={{ fontSize: 32, color: "var(--emerald)" }}>Thank You!</h2>
        <p style={{ fontSize: 17, color: "var(--ink)", fontWeight: 600 }}>
          We are ready for live CircuitVerse demonstration and questions.
        </p>
        <p style={{ fontSize: 14, color: "var(--ink-secondary)" }}>
          LG-1 • LOKESH (252U1R1217) • SHISHIRA (252U1R1218) • CHATHWIK SRI SAI (252U1R1219) • MANIKANTA (252U1R1220) • ANILKUMAR (252U1R1221)
        </p>
      </div>
    </div>
  );
}
