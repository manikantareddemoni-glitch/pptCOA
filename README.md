# pptCOA — 4-Bit Register Transfer, Common Bus & ALU System

Interactive Computer Organization and Architecture (COA) course project presentation (**Topic 4 — LG-1**) built with React, Vite, and TypeScript, paired with CircuitVerse schematics (`.cv`) and Verilog HDL source (`.v`).

## Group Members (LG-1)

| Member | Roll Number | Contribution |
| :--- | :--- | :--- |
| **LOKESH** | `252U1R1217` | Part 1 — Clock, Reset & Write-Enable Control (`write`, `dst`, 1:4 Demux) |
| **SHISHIRA** | `252U1R1218` | Part 2 — Four 4-Bit Registers (`REG_4BIT` SubCircuits `R0`–`R3`) |
| **CHATHWIK SRI SAI** | `252U1R1219` | Part 3 — Operand Multiplexers (`Src A Mux`, `Src B Mux`, `src`, `src_b`) |
| **MANIKANTA** | `252U1R1220` | Part 4 — 4-Bit ALU (`ADD`, `SUB`, `AND`, `XOR`) & Flags (`Cout`, `Zero`) |
| **ANILKUMAR** | `252U1R1221` | Part 5 — Common Bus Mode Mux (`bus_sel`), Hex/Binary Display & Verification |

## Project Files

- `src/` — Interactive 10-slide animated presentation web app (`1280×720` scaled stage, live 4-bit Register simulation, live 4:1 MUX / 1:4 DEMUX simulation, live ALU simulation, full Common Bus simulator, Speaker Notes drawer, Jump-to-Slide grid, presentation timer)
- `circuits/Register_Transfer_Common_Bus_Complete_And_Solo.cv` — Combined CircuitVerse file (5 individual parts + complete wired circuit side-by-side)
- `circuits/Register_Transfer_Common_Bus_Upgraded.cv` — 5-part modular CircuitVerse project
- `circuits/Register_Transfer_Common_Bus.v` — Original Verilog HDL source

## Running Locally

```bash
npm install
npm run dev
```

Keyboard shortcuts during presentation: `←` / `→` / `Space` (navigate), `G` (slide grid), `N` (speaker notes + Viva Q&A), `T` (timer), `F` (fullscreen), `H` (hide dock).
