// Project: 4-Bit Register Transfer and Common Bus System
// CircuitVerse Verilog source
// Four 4-bit registers share one 4-bit bus.
// MODE=0: select one register as the bus source.
// MODE=1: put external_data on the bus for loading a register.
// WRITE=1: load the selected destination register on the rising clock edge.

module register_transfer_common_bus (
    input wire clk,
    input wire [3:0] external_data,
    input wire [1:0] src,
    input wire [1:0] dst,
    input wire mode,
    input wire write,
    output reg [3:0] R0,
    output reg [3:0] R1,
    output reg [3:0] R2,
    output reg [3:0] R3,
    output reg [3:0] common_bus
);

    // Source selection: choose one register to drive the common bus.
    always @(*) begin
        case (src)
            2'b00: common_bus = R0;
            2'b01: common_bus = R1;
            2'b10: common_bus = R2;
            2'b11: common_bus = R3;
            default: common_bus = 4'b0000;
        endcase

        // MODE=1 selects external input instead of register data.
        if (mode)
            common_bus = external_data;
    end

    // Destination selection: only the selected register is loaded.
    always @(posedge clk) begin
        if (write) begin
            case (dst)
                2'b00: R0 <= common_bus;
                2'b01: R1 <= common_bus;
                2'b10: R2 <= common_bus;
                2'b11: R3 <= common_bus;
            endcase
        end
    end

endmodule
