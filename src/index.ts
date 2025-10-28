import { MarsGrid } from "./MarsGrid";
import { Robot } from "./Robot";
import { ScentStore } from "./ScentStore";

const input = `5 3
1 1 E
RFRFRFRF
3 2 N
FRRFLLFFRRFLL
0 3 W
LLFFFLFLFL`;

function run(inputStr: string) {
  const lines = inputStr.trim().split(/\r?\n/);
  const [maxX, maxY] = lines.shift()!.split(" ").map(Number);
  const grid = new MarsGrid(maxX, maxY);
  const scents = new ScentStore();

  const outputs: string[] = [];
  while (lines.length) {
    const pos = lines.shift()!;
    const instr = lines.shift()!;
    const [xStr, yStr, dir] = pos.split(" ");
    const robot = new Robot(parseInt(xStr, 10), parseInt(yStr, 10), dir as any, scents);

    for (const ch of instr) {
      if (robot.isLost) break;
      if (ch === "L") robot.turnLeft();
      if (ch === "R") robot.turnRight();
      if (ch === "F") robot.forward(grid);
    }

    outputs.push(`${robot.x} ${robot.y} ${robot.direction}${robot.isLost ? " LOST" : ""}`);
  }

  return outputs.join("\n");
}

if (require.main === module) {
  console.log(run(input));
}

export { run };
