export function HeroSchematicSvg() {
  return (
    <svg viewBox="0 0 540 360" style={{ width: "100%", height: "100%" }}>
      <defs>
        <marker id="arrowBlue" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
          <path d="M0,1 L7,4 L0,7 Z" fill="#1D4ED8" />
        </marker>
        <marker id="arrowSlate" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
          <path d="M0,1 L7,4 L0,7 Z" fill="#64748B" />
        </marker>
      </defs>

      {/* Register Bank */}
      {[0, 1, 2, 3].map((i) => {
        const y = 32 + i * 56;
        return (
          <g key={i}>
            <rect x="28" y={y} width="96" height="40" rx="6" fill="#E0F2FE" stroke="#7DD3FC" strokeWidth="1.5" />
            <text x="76" y={y + 18} textAnchor="middle" fontFamily="IBM Plex Mono" fontSize="12" fontWeight="700" fill="#0369A1">
              R{i} [3:0]
            </text>
            <text x="76" y={y + 32} textAnchor="middle" fontFamily="IBM Plex Mono" fontSize="9.5" fill="#0369A1">
              REG_4BIT
            </text>
            <line x1="124" y1={y + 20} x2="188" y2={y + 20} stroke="#64748B" strokeWidth="1.5" markerEnd="url(#arrowSlate)" />
          </g>
        );
      })}

      {/* Src Mux */}
      <polygon points="196,42 252,66 252,202 196,226" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.8" />
      <text x="224" y="128" textAnchor="middle" fontFamily="IBM Plex Mono" fontSize="11" fontWeight="700" fill="#1D4ED8">
        4:1
      </text>
      <text x="224" y="144" textAnchor="middle" fontFamily="IBM Plex Mono" fontSize="10" fontWeight="600" fill="#1D4ED8">
        MUX
      </text>
      <line x1="224" y1="246" x2="224" y2="216" stroke="#1D4ED8" strokeWidth="1.5" markerEnd="url(#arrowBlue)" />
      <text x="224" y="260" textAnchor="middle" fontFamily="IBM Plex Mono" fontSize="10.5" fontWeight="600" fill="#1E293B">
        src[1:0]
      </text>

      {/* ALU Block */}
      <rect x="276" y="164" width="128" height="72" rx="7" fill="#FEF3C7" stroke="#FCD34D" strokeWidth="1.5" />
      <text x="340" y="193" textAnchor="middle" fontFamily="IBM Plex Mono" fontSize="12" fontWeight="700" fill="#B45309">
        ALU_4BIT
      </text>
      <text x="340" y="210" textAnchor="middle" fontFamily="IBM Plex Mono" fontSize="8.8" fill="#B45309">
        ADD • SUB • AND • XOR
      </text>
      <text x="340" y="226" textAnchor="middle" fontFamily="IBM Plex Mono" fontSize="9" fill="#B45309">
        Cout | Zero
      </text>

      {/* Bus Mode Mux */}
      <polygon points="424,52 478,74 478,194 424,216" fill="#DCFCE7" stroke="#15803D" strokeWidth="1.8" />
      <text x="451" y="128" textAnchor="middle" fontFamily="IBM Plex Mono" fontSize="11" fontWeight="700" fill="#15803D">
        BUS
      </text>
      <text x="451" y="144" textAnchor="middle" fontFamily="IBM Plex Mono" fontSize="10" fontWeight="600" fill="#15803D">
        MODE
      </text>

      {/* Links to Bus Mode */}
      <line x1="252" y1="100" x2="416" y2="100" stroke="#1D4ED8" strokeWidth="2" className="wire-flow" markerEnd="url(#arrowBlue)" />
      <line x1="286" y1="100" x2="286" y2="164" stroke="#64748B" strokeWidth="1.5" strokeDasharray="4 3" />
      <line x1="404" y1="190" x2="418" y2="190" stroke="#B45309" strokeWidth="1.8" className="wire-flow" markerEnd="url(#arrowSlate)" />
      <text x="340" y="72" textAnchor="middle" fontFamily="IBM Plex Mono" fontSize="10" fill="#64748B">
        external_data[3:0]
      </text>
      <line x1="340" y1="78" x2="418" y2="132" stroke="#64748B" strokeWidth="1.3" strokeDasharray="4 3" markerEnd="url(#arrowSlate)" />

      {/* Common Bus Feedback Loop */}
      <path d="M 478 134 L 516 134 L 516 306 L 14 306 L 14 52 L 22 52" fill="none" stroke="#1D4ED8" strokeWidth="2.6" className="wire-flow" markerEnd="url(#arrowBlue)" />
      <rect x="176" y="292" width="188" height="26" rx="5" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.4" />
      <text x="270" y="309" textAnchor="middle" fontFamily="IBM Plex Mono" fontSize="11.5" fontWeight="700" fill="#1D4ED8">
        4-BIT COMMON_BUS [3:0]
      </text>

      {/* Write Enable Demux */}
      <rect x="28" y="256" width="136" height="32" rx="5" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="1.2" />
      <text x="96" y="276" textAnchor="middle" fontFamily="IBM Plex Mono" fontSize="10" fontWeight="600" fill="#1E293B">
        1:4 DEMUX (dst, write)
      </text>
    </svg>
  );
}

export function ArchitecturePipelineSvg() {
  const stages = [
    { num: "PART 1", title: "Write & Timing", sub: "clk, reset, write, dst\n1:4 Demux (EN0-EN3)", owner: "LOKESH", bg: "#E0F2FE", border: "#7DD3FC", text: "#0369A1" },
    { num: "PART 2", title: "Register Bank", sub: "4x REG_4BIT\nR0, R1, R2, R3 [3:0]", owner: "SHISHIRA", bg: "#F1F5F9", border: "#CBD5E1", text: "#1E293B" },
    { num: "PART 3", title: "Operand Muxes", sub: "Src A Mux (src)\nSrc B Mux (src_b)", owner: "CHATHWIK", bg: "#EFF6FF", border: "#1D4ED8", text: "#1D4ED8" },
    { num: "PART 4", title: "4-Bit ALU", sub: "ADD, SUB, AND, XOR\nCout & Zero Flags", owner: "MANIKANTA", bg: "#FEF3C7", border: "#FCD34D", text: "#B45309" },
    { num: "PART 5", title: "Bus & Display", sub: "Bus Mode Mux\ncommon_bus + HEX", owner: "ANILKUMAR", bg: "#DCFCE7", border: "#86EFAC", text: "#15803D" },
  ];

  return (
    <svg viewBox="0 0 1120 185" style={{ width: "100%", height: "185px" }}>
      <defs>
        <marker id="pipeArrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
          <path d="M0,1 L7,4 L0,7 Z" fill="#1D4ED8" />
        </marker>
      </defs>
      {stages.map((s, idx) => {
        const x = 10 + idx * 224;
        const lines = s.sub.split("\n");
        return (
          <g key={s.num}>
            <rect x={x} y="16" width="196" height="120" rx="8" fill={s.bg} stroke={s.border} strokeWidth="1.8" />
            <text x={x + 98} y="37" textAnchor="middle" fontFamily="IBM Plex Mono" fontSize="10.5" fontWeight="700" fill={s.text}>
              {s.num} • {s.owner}
            </text>
            <text x={x + 98} y="60" textAnchor="middle" fontFamily="Inter" fontSize="15" fontWeight="700" fill="#1E293B">
              {s.title}
            </text>
            <text x={x + 98} y="85" textAnchor="middle" fontFamily="IBM Plex Mono" fontSize="11" fill="#475569">
              {lines[0]}
            </text>
            <text x={x + 98} y="103" textAnchor="middle" fontFamily="IBM Plex Mono" fontSize="11" fill="#475569">
              {lines[1]}
            </text>
            {idx < 4 && (
              <line
                x1={x + 196}
                y1="76"
                x2={x + 220}
                y2="76"
                stroke="#1D4ED8"
                strokeWidth="2.2"
                className="wire-flow"
                markerEnd="url(#pipeArrow)"
              />
            )}
          </g>
        );
      })}
      {/* Feedback bus line */}
      <path d="M 1004 136 L 1004 166 L 332 166 L 332 140" fill="none" stroke="#1D4ED8" strokeWidth="2.2" className="wire-flow" markerEnd="url(#pipeArrow)" />
      <rect x="520" y="153" width="290" height="22" rx="4" fill="#EFF6FF" stroke="#BFDBFE" />
      <text x="665" y="168" textAnchor="middle" fontFamily="IBM Plex Mono" fontSize="10.5" fontWeight="700" fill="#1D4ED8">
        COMMON_BUS [3:0] FEEDBACK TO R0-R3
      </text>
    </svg>
  );
}
