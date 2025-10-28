import { Robot } from "../src/Robot";
import { MarsGrid } from "../src/MarsGrid";
import { ScentStore } from "../src/ScentStore";

describe("LOST and scent", () => {
  it("marks a robot lost when moving off the grid and leaves a scent", () => {
    const grid = new MarsGrid(0, 0);
    const scents = new ScentStore();
    const r = new Robot(0, 0, "N", scents);
    r.forward(grid);
    expect(r.isLost).toBe(true);
    expect(scents.has(0, 0)).toBe(true);
  });

  it("ignores forward command when scent present at edge", () => {
    const grid = new MarsGrid(0, 0);
    const scents = new ScentStore();
    scents.add(0, 0);
    const r = new Robot(0, 0, "N", scents);
    r.forward(grid);
    expect(r.isLost).toBe(false);
    expect(r.x).toBe(0);
    expect(r.y).toBe(0);
  });
});
