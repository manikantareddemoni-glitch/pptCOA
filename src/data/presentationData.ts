export interface MemberInfo {
  name: string;
  roll: string;
  part: string;
  role: string;
}

export interface SlideInfo {
  id: number;
  title: string;
  section: string;
}

export const GROUP_MEMBERS: MemberInfo[] = [
  {
    name: "LOKESH",
    roll: "252U1R1217",
    part: "Part 1: Clock, Reset & Write Control",
    role: "Built the Clock, Reset button, write/dst controls, and 1:4 Demux so only one register saves data at a time.",
  },
  {
    name: "SHISHIRA",
    roll: "252U1R1218",
    part: "Part 2: 4-Bit Register Bank (REG_4BIT)",
    role: "Built the reusable 4-bit Register (REG_4BIT) subcircuit for R0–R3 and prepared the CircuitVerse diagrams.",
  },
  {
    name: "CHATHWIK SRI SAI",
    roll: "252U1R1219",
    part: "Part 3: Operand Multiplexers",
    role: "Built the 4:1 Src A and Src B Multiplexers to pick any register (R0–R3) for transfers or ALU math.",
  },
  {
    name: "MANIKANTA",
    roll: "252U1R1220",
    part: "Part 4: 4-Bit ALU & Control Logic",
    role: "Built the 4-bit ALU (ADD, SUB, AND, XOR, Carry & Zero flags) and matched the Verilog code with truth tables.",
  },
  {
    name: "ANILKUMAR",
    roll: "252U1R1221",
    part: "Part 5: Common Bus, Display & Testing",
    role: "Built the Bus Mode Mux, Hex/Binary displays, feedback path, and verified the full circuit in CircuitVerse.",
  },
];

export const SLIDES: SlideInfo[] = [
  { id: 1, title: "Title & Group Details", section: "COA Course Project • LG-1" },
  { id: 2, title: "Why Do We Need a Common Bus?", section: "Introduction & Problem" },
  { id: 3, title: "Project Objectives", section: "Our Main Goals" },
  { id: 4, title: "How a Common Bus Transfers Data", section: "Animated Bus Flow" },
  { id: 5, title: "How a 4-Bit Register Works", section: "Animated Simulation" },
  { id: 6, title: "How a Multiplexer & Demultiplexer Work", section: "Animated Simulation" },
  { id: 7, title: "How Our 4-Bit ALU Works", section: "Animated Simulation" },
  { id: 8, title: "System Architecture (Our 5-Part Circuit)", section: "Block Diagram" },
  { id: 9, title: "Components Used in Our Project", section: "Hardware Parts" },
  { id: 10, title: "Complete CircuitVerse Circuit Diagram", section: "Real Circuit" },
  { id: 11, title: "Control Signals & Simple Truth Tables", section: "How Signals Control Data" },
  { id: 12, title: "Real-World Uses, Limits & Future Upgrades", section: "Applications & Scope" },
  { id: 13, title: "Individual Contributions (LG-1)", section: "Team Work (5 Members)" },
  { id: 14, title: "Conclusion & References", section: "Summary & Q&A" },
];
