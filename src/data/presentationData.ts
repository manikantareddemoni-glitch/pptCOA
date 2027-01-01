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
    role: "Designed Clock, Async Reset Button, write/dst inputs, 1:4 Write-Enable Demux (EN0-EN3), and overall problem architecture.",
  },
  {
    name: "SHISHIRA",
    roll: "252U1R1218",
    part: "Part 2: 4-Bit Register Bank (REG_4BIT)",
    role: "Designed reusable REG_4BIT SubCircuit (4-bit D Flip-Flop with Enable & Reset) for R0-R3 and compiled CircuitVerse schematics.",
  },
  {
    name: "CHATHWIK SRI SAI",
    roll: "252U1R1219",
    part: "Part 3: Operand Multiplexers",
    role: "Built 4:1 Src A Mux (src) and 4:1 Src B Mux (src_b) selecting operands from R0-R3, plus real-world applications & scope.",
  },
  {
    name: "MANIKANTA",
    roll: "252U1R1220",
    part: "Part 4: 4-Bit ALU & Control Logic",
    role: "Built ALU_4BIT SubCircuit (ADD, 2's complement SUB, AND, XOR, Carry & Zero flags) and Verilog HDL / truth table mapping.",
  },
  {
    name: "ANILKUMAR",
    roll: "252U1R1221",
    part: "Part 5: Common Bus, Display & Testing",
    role: "Built Bus Mode 4:1 Mux (bus_sel), Binary & Hex Bus Displays, feedback path, and verified all 6 test cases in CircuitVerse.",
  },
];

export const SLIDES: SlideInfo[] = [
  { id: 1, title: "Title & Group Details", section: "COA Course Project • LG-1" },
  { id: 2, title: "Introduction, Problem Statement & Objectives", section: "Background & Goals" },
  { id: 3, title: "COA Concepts Used", section: "Theoretical Foundation" },
  { id: 4, title: "System Architecture & Block Diagram", section: "5-Part Overview" },
  { id: 5, title: "Components Used & Their Functionality", section: "Hardware Modules" },
  { id: 6, title: "Complete CircuitVerse Circuit Diagram", section: "CircuitVerse Implementation" },
  { id: 7, title: "Detailed Circuit Working (Register, MUX & ALU)", section: "Concept & Simulation" },
  { id: 8, title: "Control Signals, Algorithms & Truth Tables", section: "Control Logic" },
  { id: 9, title: "Step-by-Step Execution & Live Simulator", section: "Operational Walkthrough" },
  { id: 10, title: "Input/Output Test Cases, Results & Observations", section: "Verification & Analysis" },
  { id: 11, title: "Applications, Limitations & Future Improvements", section: "Scope & Relevance" },
  { id: 12, title: "Individual Contributions of Group Members", section: "LG-1 Team (5 Members)" },
  { id: 13, title: "Conclusion & References", section: "Summary & Q&A" },
];

export const TEST_CASES = [
  { id: "TC-01", op: "Load R0 ← external_data", inputs: "bus_sel=01, ext=0101, dst=00, write=1, clk↑", output: "common_bus = 0101 (Hex 5), R0 = 0101", status: "PASS" },
  { id: "TC-02", op: "Load R1 ← external_data", inputs: "bus_sel=01, ext=0011, dst=01, write=1, clk↑", output: "common_bus = 0011 (Hex 3), R1 = 0011", status: "PASS" },
  { id: "TC-03", op: "Register Transfer (R2 ← R0)", inputs: "bus_sel=00, src=00, dst=10, write=1, clk↑", output: "common_bus = 0101 (Hex 5), R2 = 0101", status: "PASS" },
  { id: "TC-04", op: "ALU Add (R3 ← R0 + R1)", inputs: "bus_sel=10, src=00, src_b=01, alu_op=00, dst=11, write=1, clk↑", output: "common_bus = 1000 (Hex 8), R3 = 1000, C=0, Z=0", status: "PASS" },
  { id: "TC-05", op: "ALU Sub Zero Check (R0 - R2)", inputs: "bus_sel=10, src=00, src_b=10, alu_op=01, write=0", output: "common_bus = 0000 (Hex 0), ALU_Zero = 1", status: "PASS" },
  { id: "TC-06", op: "Hold & Async Reset", inputs: "write=0 + clk↑, then press reset", output: "write=0 holds state; reset clears R0-R3 = 0000", status: "PASS" },
];
