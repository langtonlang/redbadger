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
    const next = (idx + 3) % 4; // left is -1
    this.direction = Robot.order[next];
  }

  turnRight() {
    const idx = Robot.order.indexOf(this.direction);
    const next = (idx + 1) % 4;
    this.direction = Robot.order[next];
  }
}
