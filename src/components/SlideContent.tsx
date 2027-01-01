import { useState } from "react";
import { GROUP_MEMBERS, TEST_CASES } from "../data/presentationData";
import { ArchitecturePipelineSvg, HeroSchematicSvg } from "./Diagrams";
import { RegisterSim } from "./RegisterSim";
import { MuxSim } from "./MuxSim";
import { AluPipelineSim } from "./AluPipelineSim";
import { BusSimulator } from "./BusSimulator";

export function SlideBodyContent({ slideIndex }: { slideIndex: number }) {
  const [diagramTab, setDiagramTab] = useState<"5part" | "core">("5part");
  const [workingTab, setWorkingTab] = useState<"overview" | "register" | "mux" | "alu">("overview");
  const [execTab, setExecTab] = useState<"steps" | "sim">("steps");

  // Slide 01: Title Slide (Project Title, LG Number & Group Members)
  if (slideIndex === 0) {
    return (
      <div style={{ display: "grid", gridTemplateColumns: "1.15fr 0.85fr", gap: 28, alignItems: "center", flex: 1 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ fontSize: 14, fontWeight: 700, color: "var(--navy)", textTransform: "uppercase", letterSpacing: "0.06em" }}>
            Computer Organization &amp; Architecture (COA) • Topic #4
          </div>
          <h1 style={{ fontSize: 40, fontWeight: 800, lineHeight: 1.12, color: "var(--text-dark)" }}>
            4-Bit Register Transfer, Common Bus &amp; ALU System
          </h1>
          <p style={{ fontSize: 16.5, lineHeight: 1.5, color: "var(--text-muted)" }}>
            Design, CircuitVerse Simulation, and Verilog HDL Implementation of a Shared Common Bus Architecture
          </p>

          <div className="box" style={{ background: "#FFFFFF", border: "1.5px solid var(--navy)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <h2 style={{ fontSize: 16 }}>Learning Group: LG-1</h2>
              <span style={{ fontSize: 13, fontWeight: 600, color: "var(--text-muted)" }}>5 Members</span>
            </div>
            <table className="simple-table" style={{ fontSize: 13.5 }}>
              <thead>
                <tr>
                  <th>Student Name</th>
                  <th>Roll Number</th>
                  <th>Assigned Subsystem</th>
                </tr>
              </thead>
              <tbody>
                {GROUP_MEMBERS.map((m) => (
                  <tr key={m.roll}>
                    <td><strong>{m.name}</strong></td>
                    <td>{m.roll}</td>
                    <td>{m.part}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="box" style={{ height: "100%", justifyContent: "center", background: "#FFFFFF" }}>
          <h3 style={{ textAlign: "center", color: "var(--navy)" }}>Common Bus Block Overview</h3>
          <HeroSchematicSvg />
        </div>
      </div>
    );
  }

  // Slide 02: Introduction, Problem Statement & Objectives
  if (slideIndex === 1) {
    return (
      <div className="grid-2">
        <div className="box">
          <h2>Introduction &amp; Problem Statement</h2>
          <ul className="simple-list">
            <li><strong>Need for Data Movement:</strong> A CPU transfers data between registers (<code className="code-chip">R0–R3</code>) and feeds operands to the ALU every instruction cycle.</li>
            <li><strong>Point-to-Point Bottleneck:</strong> Wiring <code className="code-chip">n</code> registers directly requires <code className="code-chip">n(n - 1)</code> buses (12 buses / 48 wires for 4 registers; 240 buses for 16 registers).</li>
            <li><strong>Common Bus Solution:</strong> All registers share a single 4-bit <code className="code-chip">common_bus</code> where multiplexers choose one source and a demultiplexer enables one destination.</li>
          </ul>
          <div className="note-banner" style={{ marginTop: "auto" }}>
            <strong>Key Benefit:</strong> Eliminates bus contention while saving 91.7% of inter-register bus lines.
          </div>
        </div>

        <div className="box">
          <h2>Project Objectives</h2>
          <ol className="simple-list">
            <li><strong>Shared 4-Bit Bus:</strong> Connect four 4-bit registers (<code className="code-chip">R0–R3</code>) over one common bus.</li>
            <li><strong>Register Transfers:</strong> Perform synchronous transfers (<code className="code-chip">R[dst] ← R[src]</code>) on rising clock edges.</li>
            <li><strong>External Load &amp; Reset:</strong> Load external 4-bit data and clear all registers asynchronously via <code className="code-chip">reset</code>.</li>
            <li><strong>ALU Micro-Operations:</strong> Compute <code className="code-chip">ADD</code>, <code className="code-chip">SUB</code>, <code className="code-chip">AND</code>, and <code className="code-chip">XOR</code> with <code className="code-chip">Carry</code> &amp; <code className="code-chip">Zero</code> flags.</li>
            <li><strong>Modular Design:</strong> Use reusable CircuitVerse SubCircuits (<code className="code-chip">REG_4BIT</code>, <code className="code-chip">ALU_4BIT</code>) aligned with Verilog HDL.</li>
          </ol>
        </div>
      </div>
    );
  }

  // Slide 03: COA Concepts Used
  if (slideIndex === 2) {
    const concepts = [
      {
        name: "Register Transfer Language (RTL)",
        detail: "Symbolic notation describing micro-operations and data movement between registers, such as write: R[dst] ← R[src].",
      },
      {
        name: "Common Bus Architecture",
        detail: "Time-shared 4-bit highway where multiplexers choose one active source and a decoder selects one destination.",
      },
      {
        name: "Multiplexing (4:1 MUX)",
        detail: "Selects 1 out of 4 data inputs using 2-bit select lines (src, src_b, bus_sel) without bus contention.",
      },
      {
        name: "Demultiplexing (1:4 DEMUX)",
        detail: "Routes the 1-bit write signal to only one register enable line (EN0–EN3) based on dst[1:0].",
      },
      {
        name: "Edge-Triggered Storage (D Flip-Flop)",
        detail: "4-bit D Flip-Flops capture data strictly on the rising clock edge (0 → 1), preventing feedback race conditions.",
      },
      {
        name: "2's Complement ALU & Flags",
        detail: "Computes ADD, SUB (A + ~B + 1), AND, XOR and generates Carry (Cout) and Zero (NOR of output bits) flags.",
      },
    ];
    return (
      <div className="grid-3" style={{ flex: 1 }}>
        {concepts.map((c) => (
          <div key={c.name} className="box">
            <h2 style={{ fontSize: 16.5 }}>{c.name}</h2>
            <p style={{ fontSize: 14.5, lineHeight: 1.55 }}>{c.detail}</p>
          </div>
        ))}
      </div>
    );
  }

  // Slide 04: System Architecture & Block Diagram
  if (slideIndex === 3) {
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 16, flex: 1 }}>
        <div className="box" style={{ background: "#FFFFFF" }}>
          <h2>5-Part System Block Diagram</h2>
          <ArchitecturePipelineSvg />
        </div>

        <div className="grid-2">
          <div className="box">
            <h3>Data Path (4-Bit Signals)</h3>
            <ul className="simple-list">
              <li><code className="code-chip">R0–R3</code> outputs feed <code className="code-chip">Src A Mux</code> and <code className="code-chip">Src B Mux</code>.</li>
              <li><code className="code-chip">ALU_4BIT</code> processes <code className="code-chip">SRC_A</code> and <code className="code-chip">SRC_B</code> to produce <code className="code-chip">ALU_RES</code>.</li>
              <li><code className="code-chip">Bus Mode Mux</code> drives <code className="code-chip">common_bus</code> back into all 4 registers.</li>
            </ul>
          </div>
          <div className="box">
            <h3>Control Path (1-Bit &amp; 2-Bit Signals)</h3>
            <ul className="simple-list">
              <li><code className="code-chip">write</code> and <code className="code-chip">dst[1:0]</code> enable exactly one destination register.</li>
              <li><code className="code-chip">src</code>, <code className="code-chip">src_b</code>, <code className="code-chip">alu_op</code>, and <code className="code-chip">bus_sel</code> control data routing.</li>
              <li><code className="code-chip">clk</code> synchronizes writes; <code className="code-chip">reset</code> clears <code className="code-chip">R0–R3</code> asynchronously.</li>
            </ul>
          </div>
        </div>
      </div>
    );
  }

  // Slide 05: Components Used & Their Functionality
  if (slideIndex === 4) {
    const rows = [
      ["REG_4BIT (SubCircuit)", "4", "4-bit", "Stores 4-bit value (R0–R3) using a 4-bit D Flip-Flop with Enable & Async Reset."],
      ["ALU_4BIT (SubCircuit)", "1", "4-bit", "Computes ADD, SUB (A + ~B + 1), AND, XOR and generates Carry & Zero flags."],
      ["4:1 Multiplexer", "3", "4-bit", "Src A Mux (src), Src B Mux (src_b), and Bus Mode Mux (bus_sel) for bus routing."],
      ["1:4 Demultiplexer", "1", "1-bit", "Decodes dst[1:0] and routes write enable to only one register (EN0–EN3)."],
      ["Clock & Reset Button", "1 + 1", "1-bit", "clk triggers synchronous register loading; reset clears all registers to 0000."],
      ["Hex & Binary Displays", "1 + 7", "4/1-bit", "7-segment HexDisplay for bus plus binary outputs for R0–R3, common_bus, Cout, Zero."],
      ["Tunnels & Subcircuits", "30", "1/2/4-bit", "Clean named signal routing between the 5 modular member sections without wire clutter."],
    ];
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 14, flex: 1 }}>
        <table className="simple-table">
          <thead>
            <tr>
              <th>Component / SubCircuit</th>
              <th>Quantity</th>
              <th>Bit Width</th>
              <th>Functionality in Project</th>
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
        <div className="note-banner" style={{ marginTop: "auto" }}>
          <strong>SubCircuit Modularity:</strong> Wrapping <code className="code-chip">REG_4BIT</code> and <code className="code-chip">ALU_4BIT</code> into separate CircuitVerse tabs keeps the main schematic clean and easy to inspect.
        </div>
      </div>
    );
  }

  // Slide 06: Complete CircuitVerse Circuit Diagram
  if (slideIndex === 5) {
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 12, flex: 1, minHeight: 0 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div className="tab-row">
            <button className={`tab-btn ${diagramTab === "5part" ? "active" : ""}`} onClick={() => setDiagramTab("5part")}>
              5-Part Modular Circuit (Upgraded)
            </button>
            <button className={`tab-btn ${diagramTab === "core" ? "active" : ""}`} onClick={() => setDiagramTab("core")}>
              Core Direct-Wired Bus Circuit
            </button>
          </div>
          <span style={{ fontSize: 13, color: "var(--text-muted)", fontWeight: 600 }}>
            File: Register_Transfer_Common_Bus_Complete_And_Solo.cv
          </span>
        </div>

        <div className="box" style={{ flex: 1, alignItems: "center", justifyContent: "center", background: "#FFFFFF", padding: 12, overflow: "hidden" }}>
          <img
            src={diagramTab === "5part" ? "/circuit-5part.png" : "/circuit-core.png"}
            alt="CircuitVerse Complete Schematic"
            style={{ maxWidth: "100%", maxHeight: "100%", objectFit: "contain", border: "1px solid var(--border)", borderRadius: 4 }}
          />
        </div>
      </div>
    );
  }

  // Slide 07: Detailed Explanation of Circuit Working (with Interactive Tabs)
  if (slideIndex === 6) {
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 12, flex: 1, minHeight: 0 }}>
        <div className="tab-row">
          <button className={`tab-btn ${workingTab === "overview" ? "active" : ""}`} onClick={() => setWorkingTab("overview")}>
            1. Working Overview
          </button>
          <button className={`tab-btn ${workingTab === "register" ? "active" : ""}`} onClick={() => setWorkingTab("register")}>
            2. How a Register Works (Demo)
          </button>
          <button className={`tab-btn ${workingTab === "mux" ? "active" : ""}`} onClick={() => setWorkingTab("mux")}>
            3. How MUX &amp; DEMUX Work (Demo)
          </button>
          <button className={`tab-btn ${workingTab === "alu" ? "active" : ""}`} onClick={() => setWorkingTab("alu")}>
            4. How ALU Works (Demo)
          </button>
        </div>

        {workingTab === "overview" && (
          <div className="grid-2">
            <div className="box">
              <h2>Read &amp; Arithmetic Phase (Combinational)</h2>
              <ul className="simple-list">
                <li><strong>Source Selection:</strong> <code className="code-chip">Src A Mux</code> uses <code className="code-chip">src</code> to output <code className="code-chip">R[src]</code> (<code className="code-chip">SRC_A</code>), while <code className="code-chip">Src B Mux</code> outputs <code className="code-chip">R[src_b]</code> (<code className="code-chip">SRC_B</code>).</li>
                <li><strong>ALU Computation:</strong> <code className="code-chip">ALU_4BIT</code> computes ADD, SUB (<code className="code-chip">A + ~B + 1</code>), AND, and XOR continuously, setting <code className="code-chip">ALU_Carry</code> and <code className="code-chip">ALU_Zero</code>.</li>
                <li><strong>Bus Drive:</strong> <code className="code-chip">Bus Mode Mux</code> (<code className="code-chip">bus_sel</code>) places the chosen 4-bit value onto <code className="code-chip">common_bus</code> and displays it in Binary &amp; Hex.</li>
              </ul>
            </div>
            <div className="box">
              <h2>Write &amp; Storage Phase (Sequential)</h2>
              <ul className="simple-list">
                <li><strong>Destination Decode:</strong> The 1:4 <code className="code-chip">Write Enable</code> Demux sends <code className="code-chip">write</code> to only <code className="code-chip">EN[dst]</code>.</li>
                <li><strong>Rising Edge Capture:</strong> When <code className="code-chip">clk</code> transitions <code className="code-chip">0 → 1</code>, only the register with <code className="code-chip">EN = 1</code> captures <code className="code-chip">common_bus</code> into <code className="code-chip">Q</code>.</li>
                <li><strong>Hold &amp; Reset:</strong> If <code className="code-chip">write = 0</code>, all registers hold state; pressing <code className="code-chip">reset</code> clears <code className="code-chip">R0–R3</code> to <code className="code-chip">0000</code> immediately.</li>
              </ul>
            </div>
          </div>
        )}
        {workingTab === "register" && <RegisterSim />}
        {workingTab === "mux" && <MuxSim />}
        {workingTab === "alu" && <AluPipelineSim />}
      </div>
    );
  }

  // Slide 08: Control Signals, Algorithms & Truth Tables
  if (slideIndex === 7) {
    return (
      <div className="grid-2">
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <table className="simple-table" style={{ fontSize: 13 }}>
            <thead>
              <tr>
                <th>bus_sel</th>
                <th>Bus Source</th>
                <th>alu_op</th>
                <th>ALU Operation</th>
              </tr>
            </thead>
            <tbody>
              <tr><td><code className="code-chip">00</code></td><td>Selected Register <code className="code-chip">R[src]</code></td><td><code className="code-chip">00</code></td><td>ADD (<code className="code-chip">A + B</code>)</td></tr>
              <tr><td><code className="code-chip">01</code></td><td>External Data (<code className="code-chip">external_data</code>)</td><td><code className="code-chip">01</code></td><td>SUB (<code className="code-chip">A + ~B + 1</code>)</td></tr>
              <tr><td><code className="code-chip">10</code></td><td>ALU Output (<code className="code-chip">ALU_RES</code>)</td><td><code className="code-chip">10</code></td><td>AND (<code className="code-chip">A &amp; B</code>)</td></tr>
              <tr><td><code className="code-chip">11</code></td><td>Constant <code className="code-chip">0000</code></td><td><code className="code-chip">11</code></td><td>XOR (<code className="code-chip">A ^ B</code>)</td></tr>
            </tbody>
          </table>

          <table className="simple-table" style={{ fontSize: 13 }}>
            <thead>
              <tr>
                <th>write</th>
                <th>dst[1:0]</th>
                <th>EN3..EN0</th>
                <th>Action on Rising Clock Edge</th>
              </tr>
            </thead>
            <tbody>
              <tr><td><code className="code-chip">0</code></td><td><code className="code-chip">XX</code></td><td><code className="code-chip">0000</code></td><td>Hold all registers unchanged</td></tr>
              <tr><td><code className="code-chip">1</code></td><td><code className="code-chip">00</code></td><td><code className="code-chip">0001</code></td><td>Load <code className="code-chip">R0 ← common_bus</code></td></tr>
              <tr><td><code className="code-chip">1</code></td><td><code className="code-chip">01</code></td><td><code className="code-chip">0010</code></td><td>Load <code className="code-chip">R1 ← common_bus</code></td></tr>
              <tr><td><code className="code-chip">1</code></td><td><code className="code-chip">10</code></td><td><code className="code-chip">0100</code></td><td>Load <code className="code-chip">R2 ← common_bus</code></td></tr>
              <tr><td><code className="code-chip">1</code></td><td><code className="code-chip">11</code></td><td><code className="code-chip">1000</code></td><td>Load <code className="code-chip">R3 ← common_bus</code></td></tr>
            </tbody>
          </table>
        </div>

        <div className="box">
          <h2>Control Algorithm</h2>
          <ol className="simple-list" style={{ fontSize: 14.5 }}>
            <li><strong>Select Source:</strong> Set <code className="code-chip">bus_sel</code>, <code className="code-chip">src</code> / <code className="code-chip">src_b</code>, <code className="code-chip">alu_op</code>, or <code className="code-chip">external_data</code>.</li>
            <li><strong>Settle Bus:</strong> Combinational logic updates <code className="code-chip">common_bus</code> and <code className="code-chip">BUS (HEX)</code> immediately.</li>
            <li><strong>Enable Target:</strong> Set <code className="code-chip">dst</code> to target register and <code className="code-chip">write = 1</code>.</li>
            <li><strong>Clock Edge:</strong> Pulse <code className="code-chip">clk (0 → 1)</code> to latch <code className="code-chip">common_bus</code> into <code className="code-chip">R[dst]</code>.</li>
          </ol>
          <div className="note-banner" style={{ marginTop: "auto" }}>
            <strong>Verilog Equivalence:</strong> Bus selection maps to <code className="code-chip">always @(*)</code>; destination loading maps to <code className="code-chip">always @(posedge clk)</code>.
          </div>
        </div>
      </div>
    );
  }

  // Slide 09: Step-by-Step Execution & Live Simulator
  if (slideIndex === 8) {
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 12, flex: 1, minHeight: 0 }}>
        <div className="tab-row">
          <button className={`tab-btn ${execTab === "steps" ? "active" : ""}`} onClick={() => setExecTab("steps")}>
            Step-by-Step Execution Walkthrough
          </button>
          <button className={`tab-btn ${execTab === "sim" ? "active" : ""}`} onClick={() => setExecTab("sim")}>
            Interactive Live Demo Simulator
          </button>
        </div>

        {execTab === "steps" ? (
          <div className="box" style={{ flex: 1 }}>
            <h2>Complete 5-Step Execution Sequence</h2>
            <ol className="simple-list" style={{ gap: 12 }}>
              <li><strong>Step 1 — External Load into R0:</strong> Set <code className="code-chip">bus_sel=01</code>, <code className="code-chip">external_data=0101</code>, <code className="code-chip">dst=00</code>, <code className="code-chip">write=1</code>. Pulse <code className="code-chip">clk</code> → <strong>R0 becomes 0101 (Hex 5)</strong>.</li>
              <li><strong>Step 2 — External Load into R1:</strong> Set <code className="code-chip">bus_sel=01</code>, <code className="code-chip">external_data=0011</code>, <code className="code-chip">dst=01</code>, <code className="code-chip">write=1</code>. Pulse <code className="code-chip">clk</code> → <strong>R1 becomes 0011 (Hex 3)</strong>.</li>
              <li><strong>Step 3 — Register Transfer (R2 ← R0):</strong> Set <code className="code-chip">bus_sel=00</code>, <code className="code-chip">src=00</code>, <code className="code-chip">dst=10</code>, <code className="code-chip">write=1</code>. Pulse <code className="code-chip">clk</code> → <strong>R2 copies 0101 from R0</strong> via the common bus.</li>
              <li><strong>Step 4 — ALU Addition (R3 ← R0 + R1):</strong> Set <code className="code-chip">bus_sel=10</code>, <code className="code-chip">src=00</code>, <code className="code-chip">src_b=01</code>, <code className="code-chip">alu_op=00</code>, <code className="code-chip">dst=11</code>, <code className="code-chip">write=1</code>. Pulse <code className="code-chip">clk</code> → <strong>R3 stores 1000 (Hex 8)</strong>.</li>
              <li><strong>Step 5 — Zero Flag Check &amp; Reset:</strong> Set <code className="code-chip">bus_sel=10</code>, <code className="code-chip">src=00</code>, <code className="code-chip">src_b=10</code>, <code className="code-chip">alu_op=01 (SUB)</code>, <code className="code-chip">write=0</code> → <strong>common_bus = 0000, ALU_Zero = 1</strong>. Press <code className="code-chip">reset</code> to clear all registers.</li>
            </ol>
          </div>
        ) : (
          <BusSimulator compact />
        )}
      </div>
    );
  }

  // Slide 10: Input & Output Test Cases + Results and Observations
  if (slideIndex === 9) {
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 12, flex: 1 }}>
        <table className="simple-table" style={{ fontSize: 13 }}>
          <thead>
            <tr>
              <th>Test ID</th>
              <th>Operation Tested</th>
              <th>Input Control Signals</th>
              <th>Observed Output</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {TEST_CASES.map((tc) => (
              <tr key={tc.id}>
                <td><strong>{tc.id}</strong></td>
                <td><strong>{tc.op}</strong></td>
                <td><code className="code-chip">{tc.inputs}</code></td>
                <td>{tc.output}</td>
                <td><span className="pass-tag">{tc.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="grid-2">
          <div className="box" style={{ padding: "12px 15px" }}>
            <h3>Results</h3>
            <ul className="simple-list" style={{ fontSize: 13.5 }}>
              <li>All 6 test cases produced exact expected Binary &amp; Hex outputs in CircuitVerse.</li>
              <li>Register writes completed in one rising clock edge; <code className="code-chip">reset</code> cleared state immediately.</li>
            </ul>
          </div>
          <div className="box" style={{ padding: "12px 15px" }}>
            <h3>Observations</h3>
            <ul className="simple-list" style={{ fontSize: 13.5 }}>
              <li>Zero bus contention across all <code className="code-chip">bus_sel</code> modes (<code className="code-chip">00–11</code>).</li>
              <li>One-hot <code className="code-chip">EN0–EN3</code> prevented accidental writes to non-selected registers.</li>
            </ul>
          </div>
        </div>
      </div>
    );
  }

  // Slide 11: Real-World Applications, Limitations & Future Improvements
  if (slideIndex === 10) {
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 14, flex: 1 }}>
        <div className="box" style={{ padding: "14px 18px" }}>
          <h2>Real-World Applications</h2>
          <div className="grid-3">
            <div>
              <h3>CPU Internal Data Buses</h3>
              <p style={{ fontSize: 14, lineHeight: 1.45, marginTop: 4 }}>
                Processors (x86, ARM, RISC-V) use shared internal buses to connect General Purpose Registers, the ALU, and memory buffers.
              </p>
            </div>
            <div>
              <h3>Microprogrammed Control</h3>
              <p style={{ fontSize: 14, lineHeight: 1.45, marginTop: 4 }}>
                Control inputs (<code className="code-chip">src</code>, <code className="code-chip">dst</code>, <code className="code-chip">alu_op</code>, <code className="code-chip">write</code>) mirror real microinstruction control fields.
              </p>
            </div>
            <div>
              <h3>Embedded SoC Interconnects</h3>
              <p style={{ fontSize: 14, lineHeight: 1.45, marginTop: 4 }}>
                On-chip buses (ARM AMBA AHB/APB) share data lines across CPU cores, timers, and I/O peripherals to save silicon area.
              </p>
            </div>
          </div>
        </div>

        <div className="grid-2">
          <div className="box">
            <h2>Limitations</h2>
            <ul className="simple-list" style={{ fontSize: 14 }}>
              <li><strong>4-Bit Data Width:</strong> Supports values <code className="code-chip">0–15</code> instead of 8-bit or 16-bit words.</li>
              <li><strong>Single Transfer per Cycle:</strong> One shared bus allows one source broadcast at a time.</li>
              <li><strong>Manual Control Inputs:</strong> Requires manual toggling instead of automated instruction fetch.</li>
            </ul>
          </div>
          <div className="box">
            <h2>Future Improvements</h2>
            <ul className="simple-list" style={{ fontSize: 14 }}>
              <li><strong>8-Bit / 16-Bit Scaling:</strong> Widen <code className="code-chip">REG_4BIT</code>, MUXes, and <code className="code-chip">ALU_4BIT</code>.</li>
              <li><strong>Mini CPU Upgrade:</strong> Add Program Counter (PC), RAM, and an Opcode Decoder FSM.</li>
              <li><strong>Shift &amp; Tri-State Buffers:</strong> Support shift micro-operations and multi-module bus sharing.</li>
            </ul>
          </div>
        </div>
      </div>
    );
  }

  // Slide 12: Individual Contributions of Each Group Member
  if (slideIndex === 11) {
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 14, flex: 1 }}>
        <table className="simple-table">
          <thead>
            <tr>
              <th>Member Name</th>
              <th>Roll Number</th>
              <th>Assigned Module</th>
              <th>Specific Technical Contribution</th>
            </tr>
          </thead>
          <tbody>
            {GROUP_MEMBERS.map((m) => (
              <tr key={m.roll}>
                <td><strong>{m.name}</strong></td>
                <td><code className="code-chip">{m.roll}</code></td>
                <td><strong>{m.part}</strong></td>
                <td>{m.role}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="note-banner" style={{ marginTop: "auto" }}>
          All 5 members of <strong>LG-1</strong> contributed equally to hardware design, CircuitVerse implementation, testing, documentation, and live demonstration.
        </div>
      </div>
    );
  }

  // Slide 13: Conclusion & References
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16, flex: 1 }}>
      <div className="grid-2">
        <div className="box">
          <h2>Conclusion</h2>
          <ul className="simple-list">
            <li>Successfully designed, simulated, and verified a <strong>4-Bit Register Transfer, Common Bus &amp; ALU System</strong> in CircuitVerse and Verilog HDL.</li>
            <li>Demonstrated how a shared bus controlled by MUXes and a write-enable Demux replaces costly point-to-point interconnects.</li>
            <li>Achieved clean modular organization using <code className="code-chip">REG_4BIT</code> and <code className="code-chip">ALU_4BIT</code> SubCircuits across all 5 group members.</li>
          </ul>
        </div>
        <div className="box">
          <h2>References</h2>
          <ul className="simple-list">
            <li><strong>Textbook:</strong> M. Morris Mano, <em>Computer System Architecture</em>, 3rd Edition, Chapter 4 — Register Transfer and Microoperations.</li>
            <li><strong>Simulator:</strong> CircuitVerse Digital Logic Simulator &amp; Documentation (<code className="code-chip">circuitverse.org/simulator</code>).</li>
            <li><strong>Project Deliverables:</strong> <code className="code-chip">Register_Transfer_Common_Bus_Complete_And_Solo.cv</code> &amp; <code className="code-chip">Register_Transfer_Common_Bus.v</code>.</li>
          </ul>
        </div>
      </div>

      <div className="box" style={{ background: "var(--navy-light)", borderColor: "var(--navy-border)", alignItems: "center", justifyContent: "center", textAlign: "center", padding: "18px" }}>
        <h2 style={{ fontSize: 28, color: "var(--navy)" }}>Thank You!</h2>
        <p style={{ fontSize: 16, color: "var(--text-dark)", fontWeight: 600 }}>
          We are ready for live CircuitVerse demonstration and questions.
        </p>
        <p style={{ fontSize: 13.5, color: "var(--text-muted)" }}>
          LG-1 • LOKESH (252U1R1217) • SHISHIRA (252U1R1218) • CHATHWIK SRI SAI (252U1R1219) • MANIKANTA (252U1R1220) • ANILKUMAR (252U1R1221)
        </p>
      </div>
    </div>
  );
}
