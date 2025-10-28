import { MarsGrid } from "../src/MarsGrid";

describe("MarsGrid", () => {
  it("knows when a position is within bounds", () => {
    const grid = new MarsGrid(5, 3);
    expect(grid.isWithinBounds(0, 0)).toBe(true);
    expect(grid.isWithinBounds(5, 3)).toBe(true);
    expect(grid.isWithinBounds(6, 3)).toBe(false);
    expect(grid.isWithinBounds(0, 4)).toBe(false);
  });
});
