import { MarsGrid } from "./MarsGrid";
import { ScentStore } from "./ScentStore";
export type Direction = "N" | "E" | "S" | "W";

export class Robot {
  x: number;
  y: number;
  direction: Direction;
  isLost = false;
  private scents?: ScentStore;

  private static order: Direction[] = ["N", "E", "S", "W"];

  constructor(x: number, y: number, direction: Direction, scents?: ScentStore) {
    this.x = x;
    this.y = y;
    this.direction = direction;
    this.scents = scents;
  }

  turnLeft() {
    const idx = Robot.order.indexOf(this.direction);
    const next = (idx + 3) % 4;
    this.direction = Robot.order[next];
  }

turnRight() {
    const idx = Robot.order.indexOf(this.direction);
    const next = (idx + 1) % 4;
    this.direction = Robot.order[next];
  }

  forward(grid: MarsGrid) {
    if (this.isLost) return;

    const nextX = this.x + (this.direction === "E" ? 1 : this.direction === "W" ? -1 : 0);
    const nextY = this.y + (this.direction === "N" ? 1 : this.direction === "S" ? -1 : 0);

    if (!grid.isWithinBounds(nextX, nextY)) {
      if (this.scents && this.scents.has(this.x, this.y)) {
        return;
      }
      if (this.scents) this.scents.add(this.x, this.y);
      this.isLost = true;
      return;
    }

    this.x = nextX;
    this.y = nextY;
  }
}
