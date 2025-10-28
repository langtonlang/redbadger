export class MarsGrid {
  constructor(private maxX: number, private maxY: number) {}

  isWithinBounds(x: number, y: number): boolean {
    return x >= 0 && x <= this.maxX && y >= 0 && y <= this.maxY;
  }
}
