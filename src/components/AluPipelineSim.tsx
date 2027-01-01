import { useState } from "react";

const toBin4 = (n: number) => (n & 0xf).toString(2).padStart(4, "0");

export function AluPipelineSim() {
  const [a, setA] = useState(5); // 0101
  const [b, setB] = useState(3); // 0011
  const [op, setOp] = useState(0); // 0=ADD, 1=SUB, 2=AND, 3=XOR

  const addSum = a + b;
  const subSum = a + ((~b) & 0xf) + 1;
  const andRes = a & b;
  const xorRes = a ^ b;

  const y =
    op === 0 ? addSum & 0xf : op === 1 ? subSum & 0xf : op === 2 ? andRes : xorRes;
  const cout = op === 0 ? (addSum >= 16 ? 1 : 0) : op === 1 ? (subSum >= 16 ? 1 : 0) : 0;
  const zero = y === 0 ? 1 : 0;

  const ops = [
    { id: 0, code: "00", name: "ADD", expr: `${toBin4(a)} + ${toBin4(b)}`, res: toBin4(addSum & 0xf), bg: "#E0F2FE", st: "#0369A1" },
    { id: 1, code: "01", name: "SUB", expr: `${toBin4(a)} + ~${toBin4(b)} + 1`, res: toBin4(subSum & 0xf), bg: "#FEF3C7", st: "#B45309" },
    { id: 2, code: "10", name: "AND", expr: `${toBin4(a)} & ${toBin4(b)}`, res: toBin4(andRes), bg: "#DCFCE7", st: "#15803D" },
    { id: 3, code: "11", name: "XOR", expr: `${toBin4(a)} ^ ${toBin4(b)}`, res: toBin4(xorRes), bg: "#EFF6FF", st: "#1D4ED8" },
  ];

  return (
    <div className="md-columns-60-40" style={{ gap: 14 }}>
      {/* Left: Animated ALU_4BIT Internal Gate Simulation */}
      <div className="md-card" style={{ gap: 8 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <h3>ALU_4BIT Live Gate-Level Simulation</h3>
          <span className="pill-warn">alu_op = {ops[op].code} ({ops[op].name})</span>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 6 }}>
          <div style={{ display: "flex", gap: 4, alignItems: "center" }}>
            <span className="notes-stat-label">OP:</span>
            {ops.map((item) => (
              <button key={item.id} className={`bit-btn ${op === item.id ? "active" : ""}`} onClick={() => setOp(item.id)}>
                {item.code} {item.name}
              </button>
            ))}
          </div>

          <div style={{ display: "flex", gap: 10 }}>
            <div style={{ display: "flex", gap: 3, alignItems: "center" }}>
              <span className="notes-stat-label">A:</span>
              {[3, 2, 1, 0].map((bit) => (
                <button key={bit} className={`bit-btn ${(a >> bit) & 1 ? "active" : ""}`} style={{ padding: "2px 6px" }} onClick={() => setA((v) => v ^ (1 << bit))}>
                  {(a >> bit) & 1}
                </button>
              ))}
            </div>
            <div style={{ display: "flex", gap: 3, alignItems: "center" }}>
              <span className="notes-stat-label">B:</span>
              {[3, 2, 1, 0].map((bit) => (
                <button key={bit} className={`bit-btn green ${(b >> bit) & 1 ? "active" : ""}`} style={{ padding: "2px 6px" }} onClick={() => setB((v) => v ^ (1 << bit))}>
                  {(b >> bit) & 1}
                </button>
              ))}
            </div>
          </div>
        </div>

        <svg viewBox="0 0 600 280" style={{ width: "100%", height: "265px" }}>
          <defs>
            <marker id="aluArr" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
              <path d="M0,1 L7,4 L0,7 Z" fill="#1D4ED8" />
            </marker>
          </defs>

          {/* Inputs A and B */}
          <rect x="14" y="62" width="92" height="36" rx="6" fill="#E0F2FE" stroke="#7DD3FC" strokeWidth="1.6" />
          <text x="60" y="77" textAnchor="middle" fontFamily="IBM Plex Mono" fontSize="10" fontWeight="700" fill="#0369A1">A (SRC_A)</text>
          <text x="60" y="92" textAnchor="middle" fontFamily="IBM Plex Mono" fontSize="13" fontWeight="700" fill="#1E293B">{toBin4(a)}</text>

          <rect x="14" y="168" width="92" height="36" rx="6" fill="#DCFCE7" stroke="#86EFAC" strokeWidth="1.6" />
          <text x="60" y="183" textAnchor="middle" fontFamily="IBM Plex Mono" fontSize="10" fontWeight="700" fill="#15803D">B (SRC_B)</text>
          <text x="60" y="198" textAnchor="middle" fontFamily="IBM Plex Mono" fontSize="13" fontWeight="700" fill="#1E293B">{toBin4(b)}</text>

          {/* 4 Parallel Units */}
          {ops.map((u, idx) => {
            const uy = 18 + idx * 64;
            const active = op === u.id;
            return (
              <g key={u.code} onClick={() => setOp(u.id)} style={{ cursor: "pointer" }}>
                <line x1="106" y1="80" x2="160" y2={uy + 16} stroke={active ? "#0369A1" : "#E2E8F0"} strokeWidth={active ? "2" : "1"} />
                <line x1="106" y1="186" x2="160" y2={uy + 34} stroke={active ? "#15803D" : "#E2E8F0"} strokeWidth={active ? "2" : "1"} />

                <rect
                  x="162"
                  y={uy}
                  width="196"
                  height="48"
                  rx="7"
                  fill={active ? u.bg : "#F8FAFC"}
                  stroke={active ? u.st : "#CBD5E1"}
                  strokeWidth={active ? "2.2" : "1.2"}
                />
                <text x="260" y={uy + 18} textAnchor="middle" fontFamily="IBM Plex Mono" fontSize="10.5" fontWeight="700" fill={active ? u.st : "#64748B"}>
                  {u.code}: {u.name} → {u.res}
                </text>
                <text x="260" y={uy + 36} textAnchor="middle" fontFamily="IBM Plex Mono" fontSize="10" fill={active ? "#1E293B" : "#94A3B8"}>
                  {u.expr}
                </text>

                <line
                  x1="358"
                  y1={uy + 24}
                  x2="418"
                  y2={116 + idx * 14}
                  stroke={active ? "#1D4ED8" : "#CBD5E1"}
                  strokeWidth={active ? "3" : "1.3"}
                  className={active ? "wire-flow" : ""}
                />
              </g>
            );
          })}

          {/* 4:1 ALU Output Mux */}
          <polygon points="420,66 474,94 474,186 420,214" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="2.2" />
          <text x="447" y="136" textAnchor="middle" fontFamily="IBM Plex Mono" fontSize="11.5" fontWeight="700" fill="#1D4ED8">4:1</text>
          <text x="447" y="152" textAnchor="middle" fontFamily="IBM Plex Mono" fontSize="10" fontWeight="600" fill="#1E293B">MUX</text>

          {/* Output Y + Zero + Cout */}
          <line x1="474" y1="140" x2="516" y2="140" stroke="#1D4ED8" strokeWidth="3" className="wire-flow" markerEnd="url(#aluArr)" />
          <rect x="520" y="90" width="72" height="58" rx="7" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.8" />
          <text x="556" y="110" textAnchor="middle" fontFamily="IBM Plex Mono" fontSize="10" fontWeight="700" fill="#1D4ED8">ALU_RES</text>
          <text x="556" y="134" textAnchor="middle" fontFamily="IBM Plex Mono" fontSize="15" fontWeight="700" fill="#1E293B">{toBin4(y)}</text>

          <rect x="520" y="160" width="72" height="36" rx="6" fill={cout ? "#FEF3C7" : "#F8FAFC"} stroke={cout ? "#FCD34D" : "#CBD5E1"} />
          <text x="556" y="182" textAnchor="middle" fontFamily="IBM Plex Mono" fontSize="11" fontWeight="700" fill={cout ? "#B45309" : "#64748B"}>
            Cout: {cout}
          </text>

          <rect x="520" y="206" width="72" height="36" rx="6" fill={zero ? "#DCFCE7" : "#F8FAFC"} stroke={zero ? "#86EFAC" : "#CBD5E1"} />
          <text x="556" y="228" textAnchor="middle" fontFamily="IBM Plex Mono" fontSize="11" fontWeight="700" fill={zero ? "#15803D" : "#64748B"}>
            Zero: {zero}
          </text>
        </svg>
      </div>

      {/* Right: How Bus Mode Mux Completes the Transfer */}
      <div className="md-card" style={{ gap: 10 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <h3>How Bus Mode & Feedback Close the Loop</h3>
          <span className="pill-dst">CLOSED DATAPATH</span>
        </div>

        <ul className="md-list" style={{ fontSize: 12.8 }}>
          <li><strong>Step 1 (Parallel ALU):</strong> All four operations run continuously on <code className="md-inline-code">A</code> and <code className="md-inline-code">B</code>; <code className="md-inline-code">alu_op</code> picks one result.</li>
          <li><strong>Step 2 (Zero Flag):</strong> <code className="md-inline-code">Y[3:0]</code> is split into 4 bits and fed to a 4-input <code className="md-inline-code">NOR</code> gate (<code className="md-inline-code">Zero = 1</code> when <code className="md-inline-code">Y = 0000</code>).</li>
          <li><strong>Step 3 (Bus Mode Mux):</strong> <code className="md-inline-code">bus_sel = 10</code> routes <code className="md-inline-code">ALU_RES</code> onto <code className="md-inline-code">common_bus</code>.</li>
          <li><strong>Step 4 (Write-Back):</strong> <code className="md-inline-code">BUS</code> feeds back to <code className="md-inline-code">R0..R3</code>, storing <code className="md-inline-code">R[dst] ← Y</code> on <code className="md-inline-code">clk ↑</code>.</li>
        </ul>

        <div className="equation-box" style={{ fontSize: 13.5, marginTop: "auto" }}>
          {ops[op].name}: {toBin4(a)} ({a}) {["+", "-", "&", "^"][op]} {toBin4(b)} ({b}) = {toBin4(y)} ({y}) | C={cout} Z={zero}
        </div>
      </div>
    </div>
  );
}
