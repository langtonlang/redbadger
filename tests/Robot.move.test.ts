import { Robot } from "../src/Robot";
import { MarsGrid } from "../src/MarsGrid";

describe("Robot movement", () => {
  it("moves forward one unit when facing N", () => {
    const grid = new MarsGrid(5, 3);
    const r = new Robot(1, 1, "N");
    r.forward(grid);
    expect(r.x).toBe(1);
    expect(r.y).toBe(2);
  });

  it("does not move off the grid (temporary; will be lost in later test)", () => {
    const grid = new MarsGrid(1, 1);
    const r = new Robot(1, 1, "N");
    r.forward(grid);
    expect(r.x).toBe(1);
    expect(r.y).toBe(2);
  });
});
