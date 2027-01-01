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
  presenter: string;
}

export const GROUP_MEMBERS: MemberInfo[] = [
  {
    name: "MANIKANTA",
    roll: "252U1R1220",
    part: "Common Bus & Control Flow",
    role: "Designed the Common Bus transfer control logic, control signal routing, and Verilog bus model.",
  },
  {
    name: "CHATHWIK SRI SAI",
    roll: "252U1R1219",
    part: "4-Bit Register Bank (REG_4BIT)",
    role: "Built the reusable 4-bit Register (REG_4BIT) using 4 D Flip-Flops for R0–R3 and verified Load, Hold & Reset.",
  },
  {
    name: "ANILKUMAR",
    roll: "252U1R1221",
    part: "Multiplexers & Write Demux",
    role: "Built the 4:1 Source/Bus Multiplexers and 1:4 Write-Enable Demux (EN0–EN3) so only one register writes.",
  },
  {
    name: "LOKESH",
    roll: "252U1R1217",
    part: "4-Bit ALU, Architecture & Display",
    role: "Built the 4-bit ALU (ADD, SUB, AND, XOR, Carry/Zero), Hex/Binary displays, and 5-part system integration.",
  },
  {
    name: "SHISHIRA",
    roll: "252U1R1218",
    part: "Circuit Diagrams, Truth Tables & Docs",
    role: "Assembled the CircuitVerse circuit diagrams, truth-table checks, test verification, and project summary.",
  },
];

export const SLIDES: SlideInfo[] = [
  { id: 1, title: "Title & Group Details", section: "COA Course Project • LG-1", presenter: "MANIKANTA (252U1R1220)" },
  { id: 2, title: "Why Do We Need a Common Bus?", section: "Introduction & Problem", presenter: "MANIKANTA (252U1R1220)" },
  { id: 3, title: "Project Objectives", section: "Our Main Goals", presenter: "MANIKANTA (252U1R1220)" },
  { id: 4, title: "How a Common Bus Transfers Data", section: "Animated Bus Flow", presenter: "MANIKANTA (252U1R1220)" },
  { id: 5, title: "How a 4-Bit Register Works (Inside REG_4BIT)", section: "Register Architecture", presenter: "CHATHWIK SRI SAI (252U1R1219)" },
  { id: 6, title: "How a 4-Bit Register Works (Live Simulator)", section: "Load, Hold & Reset", presenter: "CHATHWIK SRI SAI (252U1R1219)" },
  { id: 7, title: "How a 4:1 Multiplexer Works (Picks Source)", section: "4:1 MUX Simulation", presenter: "ANILKUMAR (252U1R1221)" },
  { id: 8, title: "How a 1:4 Demultiplexer Works (Enables Target)", section: "1:4 DEMUX Simulation", presenter: "ANILKUMAR (252U1R1221)" },
  { id: 9, title: "How Our 4-Bit ALU Works", section: "ALU Simulation", presenter: "LOKESH (252U1R1217)" },
  { id: 10, title: "System Architecture (Our 5-Part Circuit)", section: "Block Diagram", presenter: "LOKESH (252U1R1217)" },
  { id: 11, title: "Components Used in Our Project", section: "Hardware Parts", presenter: "LOKESH (252U1R1217)" },
  { id: 12, title: "Complete CircuitVerse Circuit Diagram", section: "Real Circuit", presenter: "SHISHIRA (252U1R1218)" },
  { id: 13, title: "Control Signals & Simple Truth Tables", section: "How Signals Control Data", presenter: "SHISHIRA (252U1R1218)" },
  { id: 14, title: "Real-World Uses, Limits & Future Upgrades", section: "Applications & Scope", presenter: "SHISHIRA (252U1R1218)" },
  { id: 15, title: "Conclusion & References", section: "Summary & Q&A", presenter: "SHISHIRA (252U1R1218)" },
];
