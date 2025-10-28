import { Robot } from "../src/Robot";

describe("Robot turning", () => {
  it("turns left correctly from N -> W", () => {
    const r = new Robot(0, 0, "N");
    r.turnLeft();
    expect(r.direction).toBe("W");
  });

  it("turns right correctly from N -> E", () => {
    const r = new Robot(0, 0, "N");
    r.turnRight();
    expect(r.direction).toBe("E");
  });
});
