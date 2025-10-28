export class ScentStore {
  private set = new Set<string>();

  add(x: number, y: number) {
    this.set.add(`${x},${y}`);
  }

  has(x: number, y: number) {
    return this.set.has(`${x},${y}`);
  }
}
