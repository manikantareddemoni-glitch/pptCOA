export interface MemberInfo {
  name: string;
  roll: string;
  partNumber: number;
  partTitle: string;
  components: string;
  slideRange: string;
  speakingScript: string;
}

export interface SlideMeta {
  id: number;
  eyebrow: string;
  title: string;
  subtitle: string;
  presenter: string;
  duration: string;
  window: string;
  syllabusTag: string;
  alignmentTag: string;
  script: string;
  vivaQA: { q: string; a: string }[];
}

export const GROUP_MEMBERS: MemberInfo[] = [
  {
    name: "LOKESH",
    roll: "252U1R1217",
    partNumber: 1,
    partTitle: "Clock, Reset & Write Control",
    components: "Clock, Async Reset Button, write, dst[1:0], 1:4 Demux (EN0-EN3)",
    slideRange: "Slides 01 - 03",
    speakingScript:
      "I designed Part 1 (Clock, Reset & Write-Enable Control) and framed the Common Bus architecture. Using write and dst through a 1:4 demultiplexer, only one destination register loads on each rising clock edge.",
  },
  {
    name: "SHISHIRA",
    roll: "252U1R1218",
    partNumber: 2,
    partTitle: "Four 4-Bit Registers (REG_4BIT)",
    components: "REG_4BIT SubCircuit (x4), 4-bit D Flip-Flop, R0-R3 Binary Displays",
    slideRange: "Slide 04",
    speakingScript:
      "I built the reusable REG_4BIT SubCircuit and R0-R3 register bank. Each register wraps a 4-bit D Flip-Flop with Enable and Asynchronous Reset so data updates cleanly on CLK rising edge.",
  },
  {
    name: "CHATHWIK SRI SAI",
    roll: "252U1R1219",
    partNumber: 3,
    partTitle: "Operand Multiplexers (Src A & Src B)",
    components: "4:1 Src A Mux (src[1:0]), 4:1 Src B Mux (src_b[1:0]), R0-R3 Tunnels",
    slideRange: "Slide 05 & 09",
    speakingScript:
      "I implemented Part 3 (Operand Multiplexers). Src A Mux selects any register R0-R3 onto SRC_A for direct transfers or ALU operand A, while Src B Mux selects operand B for ALU operations.",
  },
  {
    name: "MANIKANTA",
    roll: "252U1R1220",
    partNumber: 4,
    partTitle: "4-Bit ALU & Control Logic",
    components: "ALU_4BIT SubCircuit, Adder, 2's Comp Subtractor, AND, XOR, Zero/Carry",
    slideRange: "Slides 06 - 07",
    speakingScript:
      "I designed Part 4 (ALU_4BIT SubCircuit) and the RTL/Verilog control mapping. It computes ADD, SUB (A + ~B + 1), AND, and XOR selected by alu_op[1:0], generating ALU_Carry and ALU_Zero flags.",
  },
  {
    name: "ANILKUMAR",
    roll: "252U1R1221",
    partNumber: 5,
    partTitle: "Common Bus Mode, Display & Testing",
    components: "4:1 Bus Mode Mux (bus_sel), external_data, common_bus, BUS (HEX)",
    slideRange: "Slide 08 & 10",
    speakingScript:
      "I built Part 5 (Common Bus Mode Mux & Hex/Binary Displays) and verified all live test cases: external loading, register-to-register transfers, arithmetic micro-operations, and async reset.",
  },
];

export const SLIDES: SlideMeta[] = [
  {
    id: 1,
    eyebrow: "SLIDE 01 • COA TOPIC 4 • LEARNING GROUP 1",
    title: "4-Bit Register Transfer, Common Bus & ALU System",
    subtitle: "Interactive Animated Simulation & Hardware Architecture (LG-1)",
    presenter: "LOKESH (LG-1 Lead)",
    duration: "0:40",
    window: "00:00 - 00:40",
    syllabusTag: "COA • Chapter 4: Register Transfer & Microoperations",
    alignmentTag: "5 Members • LG-1",
    script:
      "Welcome everyone. We are Learning Group 1 presenting COA Topic 4: 4-Bit Register Transfer, Common Bus & ALU System. Every member built one modular subsystem of this architecture.",
    vivaQA: [
      {
        q: "Why did you include an ALU and Reset with the Common Bus?",
        a: "So the system demonstrates both pure Register Transfer Language (R[dst] <- R[src]) and arithmetic/logic micro-operations across five distinct modular hardware parts.",
      },
    ],
  },
  {
    id: 2,
    eyebrow: "SLIDE 02 • PROBLEM STATEMENT & OBJECTIVES",
    title: "Why a Shared Common Bus?",
    subtitle: "Eliminating the n(n - 1) point-to-point wiring bottleneck in multi-register CPUs",
    presenter: "LOKESH (252U1R1217)",
    duration: "0:55",
    window: "00:40 - 01:35",
    syllabusTag: "Scalability • RTL Objectives",
    alignmentTag: "Problem & Goals",
    script:
      "Connecting n registers directly takes n(n-1) separate paths. For 4 registers that is 12 paths (48 wires), and for 16 registers it is 240 paths. A shared 4-bit common bus reduces this to 1 bus controlled by multiplexers and a write decoder.",
    vivaQA: [
      {
        q: "How many buses does a Common Bus System need for 16 registers?",
        a: "Still just 1 shared bus—saving 239 dedicated buses compared to point-to-point wiring.",
      },
    ],
  },
  {
    id: 3,
    eyebrow: "SLIDE 03 • SYSTEM ARCHITECTURE",
    title: "5-Part Modular Hardware Pipeline",
    subtitle: "Data path, control path, and member ownership across all 5 subsystems",
    presenter: "LOKESH (252U1R1217)",
    duration: "0:50",
    window: "01:35 - 02:25",
    syllabusTag: "Architecture • Data Path & Control Path",
    alignmentTag: "5-Member Split",
    script:
      "The system splits cleanly into five interconnected hardware parts: Part 1 controls clock, reset, and write decoding; Part 2 holds R0-R3; Part 3 selects operands; Part 4 computes ALU results; Part 5 drives the common bus and displays.",
    vivaQA: [
      {
        q: "How is bus contention prevented?",
        a: "Bus Mode Mux ensures only one driver reaches common_bus at a time, and the 1:4 Demux ensures at most one register has EN = 1.",
      },
    ],
  },
  {
    id: 4,
    eyebrow: "SLIDE 04 • INTERACTIVE SIMULATION • HOW A REGISTER WORKS",
    title: "How a 4-Bit Register (REG_4BIT) Works",
    subtitle: "Live animated simulation of D[3:0], Enable (EN), Rising-Edge Clock (CLK ↑), and Async Reset",
    presenter: "SHISHIRA (252U1R1218)",
    duration: "1:15",
    window: "02:25 - 03:40",
    syllabusTag: "D Flip-Flop • Synchronous Load & Hold",
    alignmentTag: "Part 2 • Live Sim",
    script:
      "Let us simulate how a 4-bit register works. Toggle D[3:0] and EN: when EN=1, pulsing CLK ↑ captures D into Q; when EN=0, Q holds its stored bits safely. Pressing Reset clears Q to 0000 asynchronously.",
    vivaQA: [
      {
        q: "Why use edge-triggered D Flip-Flops instead of level-sensitive latches?",
        a: "Because common_bus loops back to D, edge-triggering prevents race-around oscillations during a clock pulse.",
      },
    ],
  },
  {
    id: 5,
    eyebrow: "SLIDE 05 • INTERACTIVE SIMULATION • HOW A MULTIPLEXER WORKS",
    title: "How Multiplexers & Demultiplexers Work",
    subtitle: "Live animated 4:1 MUX source selection (src) and 1:4 DEMUX write-enable decoding (dst)",
    presenter: "CHATHWIK SRI SAI (252U1R1219)",
    duration: "1:15",
    window: "03:40 - 04:55",
    syllabusTag: "Combinational Routing • One-Hot Enable",
    alignmentTag: "Part 3 • Live Sim",
    script:
      "On the left, changing src (00 to 11) switches which register R0-R3 flows through the 4:1 Multiplexer to SRC_A. On the right, changing dst and write routes an active-high enable to only one target register via the 1:4 Demultiplexer.",
    vivaQA: [
      {
        q: "What is the difference between a MUX and a DEMUX in this circuit?",
        a: "The 4:1 MUX selects 1 of 4 register outputs to read onto the bus; the 1:4 DEMUX routes the 1-bit write signal to 1 of 4 register enable pins.",
      },
    ],
  },
  {
    id: 6,
    eyebrow: "SLIDE 06 • INTERACTIVE SIMULATION • 4-BIT ALU & BUS LOOP",
    title: "How the 4-Bit ALU & Feedback Bus Work",
    subtitle: "Live animated simulation of ADD, 2's-complement SUB (A+~B+1), AND, XOR, Carry & Zero flags",
    presenter: "MANIKANTA (252U1R1220)",
    duration: "1:15",
    window: "04:55 - 06:10",
    syllabusTag: "ALU_4BIT • 2's Complement • Zero Flag",
    alignmentTag: "Part 4 • Live Sim",
    script:
      "Inside ALU_4BIT, all four operations run in parallel on A and B. Clicking alu_op switches the 4:1 result MUX between ADD, SUB (using A + ~B + 1), AND, and XOR, updating Carry and Zero flags immediately.",
    vivaQA: [
      {
        q: "How is Zero flag generated?",
        a: "The 4-bit output Y is split into 4 single-bit lines and passed to a 4-input NOR gate, outputting 1 only when Y == 0000.",
      },
    ],
  },
  {
    id: 7,
    eyebrow: "SLIDE 07 • CONTROL SIGNALS, TRUTH TABLES & VERILOG",
    title: "Control Signals, Truth Tables & Verilog HDL",
    subtitle: "Complete bus_sel, alu_op, write/dst tables and RTL behavioral Verilog mapping",
    presenter: "MANIKANTA (252U1R1220)",
    duration: "0:55",
    window: "06:10 - 07:05",
    syllabusTag: "Truth Tables • Verilog Behavioral RTL",
    alignmentTag: "Control & HDL",
    script:
      "These truth tables specify every control line. Notice how combinational bus selection maps directly to always @(*), while destination register loading maps to always @(posedge clk).",
    vivaQA: [
      {
        q: "Why is common_bus combinational while R0-R3 are sequential?",
        a: "common_bus must settle before the rising clock edge so the destination register samples stable data.",
      },
    ],
  },
  {
    id: 8,
    eyebrow: "SLIDE 08 • FULL SYSTEM SIMULATION & TEST CASES",
    title: "Live Common Bus Simulator & Verified Test Cases",
    subtitle: "Execute full R[dst] <- R[src], External Load, and ALU Write-Back live on the deck",
    presenter: "ANILKUMAR (252U1R1221)",
    duration: "1:25",
    window: "07:05 - 08:30",
    syllabusTag: "Live Demo • 6 Verified Test Cases",
    alignmentTag: "Part 5 • Verification",
    script:
      "Here is the complete live system simulator: let us run Preset 1 (Load R0=5), Preset 2 (Load R1=3), Preset 3 (Transfer R2 <- R0), Preset 4 (R3 <- R0 + R1 = 8), and Preset 5 (R0 - R2 sets Zero = 1).",
    vivaQA: [
      {
        q: "What happens if we try to write with write = 0?",
        a: "common_bus still updates combinationally, but pulsing CLK leaves all four registers unchanged.",
      },
    ],
  },
  {
    id: 9,
    eyebrow: "SLIDE 09 • APPLICATIONS, FUTURE WORK & TEAM",
    title: "Applications, Future Scope & LG-1 Contributions",
    subtitle: "Real-world CPU datapath context plus individual ownership of all 5 members",
    presenter: "CHATHWIK SRI SAI (252U1R1219)",
    duration: "0:55",
    window: "08:30 - 09:25",
    syllabusTag: "Applications • Roadmap • 5 Members",
    alignmentTag: "LG-1 Contributions",
    script:
      "This shared-bus datapath mirrors real CPU internal buses in RISC-V, ARM, and x86 cores. Below is each LG-1 member's hardware part and roll number.",
    vivaQA: [
      {
        q: "How can this project be scaled next?",
        a: "Widen registers and bus to 8 bits, add a Program Counter, RAM, and an instruction decoder FSM to form an 8-bit Mini CPU.",
      },
    ],
  },
  {
    id: 10,
    eyebrow: "SLIDE 10 • CONCLUSION & REFERENCES",
    title: "Conclusion, References & Live Q&A",
    subtitle: "Summary of COA Topic 4 outcomes and CircuitVerse / Verilog deliverables",
    presenter: "ALL MEMBERS (LG-1)",
    duration: "0:35",
    window: "09:25 - 10:00",
    syllabusTag: "COA Topic 4 • Project Complete",
    alignmentTag: "Thank You",
    script:
      "In summary, we built and verified a 5-part 4-bit Register Transfer, Common Bus, and ALU System with live simulations and CircuitVerse subcircuits. Thank you—we are ready for questions.",
    vivaQA: [],
  },
];

export const TEST_CASES = [
  { step: "TC-01", op: "Load R0 = 0101", inputs: "bus_sel=01, ext=0101, dst=00, w=1, clk↑", out: "BUS=0101 (5), R0=0101" },
  { step: "TC-02", op: "Load R1 = 0011", inputs: "bus_sel=01, ext=0011, dst=01, w=1, clk↑", out: "BUS=0011 (3), R1=0011" },
  { step: "TC-03", op: "Copy R2 <- R0", inputs: "bus_sel=00, src=00, dst=10, w=1, clk↑", out: "BUS=0101 (5), R2=0101" },
  { step: "TC-04", op: "ADD R3 <- R0+R1", inputs: "bus_sel=10, src=00, src_b=01, op=00, dst=11, w=1", out: "BUS=1000 (8), R3=1000, C=0, Z=0" },
  { step: "TC-05", op: "SUB Zero Test", inputs: "bus_sel=10, src=00, src_b=10, op=01, w=0", out: "BUS=0000 (0), Zero=1" },
  { step: "TC-06", op: "Hold & Reset", inputs: "w=0 + clk↑, then press reset", out: "Hold keeps state; reset clears 0000" },
];
