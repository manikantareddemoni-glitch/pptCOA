import { useState } from "react";
import { GROUP_MEMBERS, TEST_CASES } from "../data/presentationData";
import { ArchitecturePipelineSvg, HeroSchematicSvg } from "./Diagrams";
import { RegisterSim } from "./RegisterSim";
import { MuxSim } from "./MuxSim";
import { AluPipelineSim } from "./AluPipelineSim";
import { BusSimulator } from "./BusSimulator";

export function SlideBodyContent({ slideIndex }: { slideIndex: number }) {
  const [regCount, setRegCount] = useState(4);
  const [viewMode, setViewMode] = useState<"sim" | "cases">("sim");

  // Slide 1: Hero Split
  if (slideIndex === 0) {
    return (
      <div className="md-columns-60-40" style={{ alignItems: "center" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <span className="pill-src">COA TOPIC #4</span>
            <span className="pill-dst">LEARNING GROUP 1 (LG-1)</span>
            <span className="hero-chip">INTERACTIVE SIMULATION</span>
          </div>

          <h1 className="slide-hero-title">
            4-Bit Register Transfer, Common Bus & ALU System
          </h1>

          <p className="slide-hero-sub">
            A modular 5-part digital architecture demonstrating how 4-bit registers,
            multiplexers, demultiplexers, and an ALU operate over a shared common bus.
          </p>

          <div className="md-card" style={{ padding: "11px 14px", gap: 6 }}>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: 10.5, fontWeight: 700, color: "var(--color-accent)" }}>
              GROUP MEMBERS • LG-1 (5 MEMBERS)
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4px 14px", fontSize: 12.5 }}>
              {GROUP_MEMBERS.map((m) => (
                <div key={m.roll} style={{ display: "flex", justifyContent: "space-between", fontFamily: "var(--font-mono)", fontSize: 11.5 }}>
                  <strong>{m.name}</strong>
                  <span style={{ color: "var(--color-text-secondary)" }}>{m.roll}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="md-card" style={{ height: "100%", justifyContent: "space-between" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, fontWeight: 600, color: "var(--color-text-secondary)" }}>
              ANIMATED COMMON BUS ARCHITECTURE
            </span>
            <span className="pill-src">4-BIT BUS</span>
          </div>
          <HeroSchematicSvg />
        </div>
      </div>
    );
  }

  // Slide 2: Problem Statement & Objectives
  if (slideIndex === 1) {
    const p2pBuses = regCount * (regCount - 1);
    const p2pWires = p2pBuses * 4;
    return (
      <div className="md-columns">
        <div className="md-card">
          <h2>Problem Statement & Project Objectives</h2>
          <ul className="md-list">
            <li>
              <strong>Point-to-Point Bottleneck:</strong> Connecting <code className="md-inline-code">n</code> registers directly needs{" "}
              <code className="md-inline-code">n(n - 1)</code> separate buses—costly in silicon area and wiring.
            </li>
            <li>
              <strong>Shared Bus Solution:</strong> All registers share one <code className="md-inline-code">4-bit common_bus</code> controlled by MUXes and a write decoder.
            </li>
            <li>
              <strong>Key Objectives:</strong> Synchronous register transfers (<code className="md-inline-code">R[dst] ← R[src]</code>), external load, ALU micro-operations, and async reset.
            </li>
          </ul>
          <div className="equation-box" style={{ marginTop: "auto" }}>
            Point-to-Point: n(n - 1) Buses &nbsp;→&nbsp; Common Bus: 1 Shared Bus
          </div>
        </div>

        <div className="md-card">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <h3>Interactive Bus Scalability Comparison</h3>
            <span className="pill-src">n = {regCount} REGISTERS</span>
          </div>
          <div style={{ display: "flex", gap: 6 }}>
            {[4, 8, 16, 32].map((n) => (
              <button key={n} className={`bit-btn ${regCount === n ? "active" : ""}`} onClick={() => setRegCount(n)}>
                {n} Registers
              </button>
            ))}
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginTop: 4 }}>
            <div style={{ background: "var(--color-danger-bg)", border: "1px solid var(--color-danger-border)", borderRadius: 8, padding: 14 }}>
              <div style={{ fontFamily: "var(--font-mono)", fontSize: 10.5, fontWeight: 700, color: "var(--color-danger-text)" }}>
                POINT-TO-POINT WIRING
              </div>
              <div style={{ fontFamily: "var(--font-mono)", fontSize: 28, fontWeight: 700, color: "var(--color-danger-text)", marginTop: 4 }}>
                {p2pBuses} buses
              </div>
              <div style={{ fontFamily: "var(--font-mono)", fontSize: 11.5, color: "var(--color-danger-text)" }}>
                {p2pWires} physical wires (4-bit)
              </div>
            </div>

            <div style={{ background: "var(--color-dst-bg)", border: "1px solid var(--color-dst-border)", borderRadius: 8, padding: 14 }}>
              <div style={{ fontFamily: "var(--font-mono)", fontSize: 10.5, fontWeight: 700, color: "var(--color-dst-text)" }}>
                COMMON BUS SYSTEM
              </div>
              <div style={{ fontFamily: "var(--font-mono)", fontSize: 28, fontWeight: 700, color: "var(--color-dst-text)", marginTop: 4 }}>
                1 bus
              </div>
              <div style={{ fontFamily: "var(--font-mono)", fontSize: 11.5, color: "var(--color-dst-text)" }}>
                4 data wires + select lines
              </div>
            </div>
          </div>

          <div className="callout-box" style={{ marginTop: "auto" }}>
            For <strong>n = {regCount}</strong> registers, the common bus eliminates{" "}
            <strong>{p2pBuses - 1} redundant 4-bit buses</strong> ({Math.round(((p2pBuses - 1) / p2pBuses) * 100)}% reduction).
          </div>
        </div>
      </div>
    );
  }

  // Slide 3: System Architecture (5-Part Pipeline)
  if (slideIndex === 2) {
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 14, flex: 1 }}>
        <div className="md-card" style={{ padding: "14px 18px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <h3>5-Part Modular Hardware Pipeline</h3>
            <span className="slide-meta-pill">1 SUBSYSTEM PER MEMBER</span>
          </div>
          <ArchitecturePipelineSvg />
        </div>

        <div className="md-columns">
          <div className="md-card">
            <h3>Data Path (4-Bit Wide)</h3>
            <ul className="md-list">
              <li><code className="md-inline-code">REG_4BIT (R0-R3)</code> stores four 4-bit values and drives <code className="md-inline-code">Src A</code> &amp; <code className="md-inline-code">Src B</code> MUXes.</li>
              <li><code className="md-inline-code">ALU_4BIT</code> computes <code className="md-inline-code">ADD, SUB, AND, XOR</code> and outputs <code className="md-inline-code">Cout</code> &amp; <code className="md-inline-code">Zero</code>.</li>
              <li><code className="md-inline-code">Bus Mode Mux</code> places the selected data onto <code className="md-inline-code">common_bus</code> and loops back to <code className="md-inline-code">D</code>.</li>
            </ul>
          </div>
          <div className="md-card">
            <h3>Control Path (1-Bit & 2-Bit Signals)</h3>
            <ul className="md-list">
              <li><code className="md-inline-code">write</code> + <code className="md-inline-code">dst[1:0]</code> decode via 1:4 Demux into one-hot <code className="md-inline-code">EN0..EN3</code>.</li>
              <li><code className="md-inline-code">src</code>, <code className="md-inline-code">src_b</code>, <code className="md-inline-code">alu_op</code>, and <code className="md-inline-code">bus_sel</code> steer combinational routing.</li>
              <li>Shared <code className="md-inline-code">clk</code> triggers writes on rising edge; <code className="md-inline-code">reset</code> clears asynchronously.</li>
            </ul>
          </div>
        </div>
      </div>
    );
  }

  // Slide 4: How a 4-Bit Register Works (Interactive Simulation)
  if (slideIndex === 3) {
    return <RegisterSim />;
  }

  // Slide 5: How Multiplexers & Demultiplexers Work (Interactive Simulation)
  if (slideIndex === 4) {
    return <MuxSim />;
  }

  // Slide 6: How the 4-Bit ALU & Feedback Bus Work (Interactive Simulation)
  if (slideIndex === 5) {
    return <AluPipelineSim />;
  }

  // Slide 7: Control Signals, Truth Tables & Verilog HDL
  if (slideIndex === 6) {
    return (
      <div className="md-columns">
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <div className="md-table-wrap">
            <table className="md-table">
              <thead>
                <tr>
                  <th>bus_sel</th>
                  <th>Bus Source</th>
                  <th>alu_op</th>
                  <th>ALU Function</th>
                </tr>
              </thead>
              <tbody>
                <tr><td><code>00</code></td><td><code className="md-inline-code">R[src]</code> (Reg Copy)</td><td><code>00</code></td><td><code>ADD (A + B)</code></td></tr>
                <tr><td><code>01</code></td><td><code className="md-inline-code">external_data</code></td><td><code>01</code></td><td><code>SUB (A + ~B + 1)</code></td></tr>
                <tr><td><code>10</code></td><td><code className="md-inline-code">ALU_RES</code></td><td><code>10</code></td><td><code>AND (A & B)</code></td></tr>
                <tr><td><code>11</code></td><td><code>0000</code> (Clear)</td><td><code>11</code></td><td><code>XOR (A ^ B)</code></td></tr>
              </tbody>
            </table>
          </div>

          <div className="md-table-wrap">
            <table className="md-table">
              <thead>
                <tr>
                  <th>write</th>
                  <th>dst[1:0]</th>
                  <th>EN3..EN0</th>
                  <th>RTL Operation @ posedge clk</th>
                </tr>
              </thead>
              <tbody>
                <tr><td><code>0</code></td><td><code>XX</code></td><td><code>0000</code></td><td>Hold all registers</td></tr>
                <tr><td><code>1</code></td><td><code>00</code></td><td><code>0001</code></td><td><code>R0 &lt;- common_bus</code></td></tr>
                <tr><td><code>1</code></td><td><code>01</code></td><td><code>0010</code></td><td><code>R1 &lt;- common_bus</code></td></tr>
                <tr><td><code>1</code></td><td><code>10</code></td><td><code>0100</code></td><td><code>R2 &lt;- common_bus</code></td></tr>
                <tr><td><code>1</code></td><td><code>11</code></td><td><code>1000</code></td><td><code>R3 &lt;- common_bus</code></td></tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="md-card">
          <h3>RTL Execution Steps & Verilog Mapping</h3>
          <ol className="md-list" style={{ fontSize: 12.8 }}>
            <li>Set <code className="md-inline-code">bus_sel</code>, <code className="md-inline-code">src</code>/<code className="md-inline-code">src_b</code>/<code className="md-inline-code">alu_op</code> or <code className="md-inline-code">external_data</code>.</li>
            <li>Observe settled value on <code className="md-inline-code">common_bus</code> &amp; <code className="md-inline-code">BUS (HEX)</code>.</li>
            <li>Set <code className="md-inline-code">dst</code> and <code className="md-inline-code">write = 1</code>, then pulse <code className="md-inline-code">clk (0 → 1)</code>.</li>
          </ol>
          <pre
            style={{
              background: "#0F172A",
              color: "#E2E8F0",
              fontFamily: "var(--font-mono)",
              fontSize: 11.2,
              lineHeight: 1.48,
              padding: "11px 13px",
              borderRadius: 7,
              overflow: "hidden",
              marginTop: "auto",
            }}
          >{`// Combinational Bus Selection
always @(*) begin
  case (src) ... endcase
  if (mode) common_bus = external_data;
end

// Synchronous Destination Load
always @(posedge clk)
  if (write) R[dst] <= common_bus;`}</pre>
        </div>
      </div>
    );
  }

  // Slide 8: Full Interactive Common Bus Simulator & Verified Test Cases
  if (slideIndex === 7) {
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 10, flex: 1, minHeight: 0 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div className="seg-tabs">
            <button className={`seg-tab ${viewMode === "sim" ? "active" : ""}`} onClick={() => setViewMode("sim")}>
              Live Full System Simulator
            </button>
            <button className={`seg-tab ${viewMode === "cases" ? "active" : ""}`} onClick={() => setViewMode("cases")}>
              6 Verified Test Cases & Results
            </button>
          </div>
          <span className="pill-dst">ZERO CONTENTION VERIFIED</span>
        </div>

        {viewMode === "sim" ? (
          <BusSimulator compact />
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 10, flex: 1 }}>
            <div className="md-table-wrap">
              <table className="md-table">
                <thead>
                  <tr>
                    <th>Test</th>
                    <th>Operation</th>
                    <th>Applied Control Inputs</th>
                    <th>Expected Output</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {TEST_CASES.map((tc) => (
                    <tr key={tc.step}>
                      <td><strong style={{ fontFamily: "var(--font-mono)" }}>{tc.step}</strong></td>
                      <td><strong>{tc.op}</strong></td>
                      <td><code className="md-inline-code">{tc.inputs}</code></td>
                      <td style={{ fontFamily: "var(--font-mono)", fontSize: 11.5 }}>{tc.out}</td>
                      <td><span className="pill-dst">PASS</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="callout-box" style={{ marginTop: "auto" }}>
              <strong>Result:</strong> Every transfer completes in one rising clock edge; <code className="md-inline-code">write = 0</code> safely freezes all registers, and <code className="md-inline-code">reset</code> clears <code className="md-inline-code">R0..R3</code> immediately.
            </div>
          </div>
        )}
      </div>
    );
  }

  // Slide 9: Applications, Limitations & 5-Member Contributions
  if (slideIndex === 8) {
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 12, flex: 1 }}>
        <div className="md-columns" style={{ flex: "0 0 auto" }}>
          <div className="md-card" style={{ padding: "11px 14px", gap: 5 }}>
            <h3>Real-World Applications</h3>
            <ul className="md-list" style={{ fontSize: 12.2 }}>
              <li><strong>CPU Internal Data Buses:</strong> Routing GPRs, ALU, and memory buffers in RISC-V, ARM, and x86 cores.</li>
              <li><strong>Microprogrammed Control & SoCs:</strong> Control lines mirror microinstruction fields and shared on-chip buses.</li>
            </ul>
          </div>
          <div className="md-card" style={{ padding: "11px 14px", gap: 5 }}>
            <h3>Limitations & Future Scope</h3>
            <ul className="md-list" style={{ fontSize: 12.2 }}>
              <li><strong>Current Limits:</strong> 4-bit width, manual control lines, and 1 transfer per clock cycle.</li>
              <li><strong>Future Upgrade:</strong> Expand to 8-bit width with Program Counter, RAM, and Instruction Decoder FSM.</li>
            </ul>
          </div>
        </div>

        <div className="md-columns-5" style={{ flex: 1 }}>
          {GROUP_MEMBERS.map((m) => (
            <div key={m.roll} className="md-card" style={{ padding: 11, gap: 6 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span className="pill-src">PART {m.partNumber}</span>
                <span style={{ fontFamily: "var(--font-mono)", fontSize: 9.5, color: "var(--color-text-secondary)" }}>
                  {m.slideRange}
                </span>
              </div>
              <div>
                <div style={{ fontSize: 13.5, fontWeight: 700 }}>{m.name}</div>
                <div style={{ fontFamily: "var(--font-mono)", fontSize: 10.5, color: "var(--color-accent)", fontWeight: 600 }}>
                  {m.roll}
                </div>
              </div>
              <div style={{ fontSize: 11.8, fontWeight: 700 }}>{m.partTitle}</div>
              <div style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--color-text-secondary)", lineHeight: 1.35 }}>
                {m.components}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Slide 10: Conclusion, References & Q&A
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14, flex: 1 }}>
      <div className="md-columns">
        <div className="md-card">
          <h3>Conclusion</h3>
          <ul className="md-list">
            <li>Built a complete <strong>4-Bit Register Transfer, Common Bus & ALU System</strong> with live interactive simulations.</li>
            <li>Demonstrated how <code className="md-inline-code">REG_4BIT</code>, <code className="md-inline-code">4:1 MUX</code>, <code className="md-inline-code">1:4 DEMUX</code>, and <code className="md-inline-code">ALU_4BIT</code> eliminate <code className="md-inline-code">n(n - 1)</code> wiring.</li>
            <li>Verified zero contention and clean modular ownership across all 5 members of LG-1.</li>
          </ul>
        </div>
        <div className="md-card">
          <h3>References & Project Files</h3>
          <ul className="md-list">
            <li>M. Morris Mano, <em>Computer System Architecture</em>, 3rd Ed., Ch. 4: Register Transfer & Microoperations.</li>
            <li>CircuitVerse Simulator — <code className="md-inline-code">circuitverse.org/simulator</code></li>
            <li>Repo Deliverables: <code className="md-inline-code">Register_Transfer_Common_Bus_Complete_And_Solo.cv</code> &amp; <code className="md-inline-code">Register_Transfer_Common_Bus.v</code></li>
          </ul>
        </div>
      </div>

      <div
        className="md-card"
        style={{
          flex: 1,
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          gap: 6,
        }}
      >
        <div style={{ fontSize: 42, fontWeight: 700, letterSpacing: "-0.02em" }}>THANK YOU!</div>
        <div style={{ fontSize: 22, fontWeight: 700, color: "var(--color-accent)" }}>Questions & Live Simulation?</div>
        <div style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: "var(--color-text-secondary)", marginTop: 4 }}>
          LG-1 • LOKESH • SHISHIRA • CHATHWIK SRI SAI • MANIKANTA • ANILKUMAR
        </div>
      </div>
    </div>
  );
}
