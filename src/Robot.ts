import { MarsGrid } from "./MarsGrid";
export type Direction = "N" | "E" | "S" | "W";

export class Robot {
  x: number;
  y: number;
  direction: Direction;

  private static order: Direction[] = ["N", "E", "S", "W"];

  constructor(x: number, y: number, direction: Direction) {
    this.x = x;
    this.y = y;
    this.direction = direction;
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
    if (this.direction === "N") this.y += 1;
    else if (this.direction === "S") this.y -= 1;
    else if (this.direction === "E") this.x += 1;
    else if (this.direction === "W") this.x -= 1;
  }
}
