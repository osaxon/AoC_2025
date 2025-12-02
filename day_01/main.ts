import { readInputData } from "../readFile";

function formatToInstructionsArray(data: string): string[] {
  return data.split("\n").filter((line) => line.trim() !== "");
}

async function loadInstructions(): Promise<string[]> {
  const rawData = await readInputData("day_01/input.txt");
  return formatToInstructionsArray(rawData);
}

export function solve(instructions: string[]): number {
  const startPos: number = 50;
  const max: number = 99;
  let currPos: number = startPos;
  let zeroCount: number = 0;

  for (let i = 0; i < instructions.length; i++) {
    const instruction = instructions[i]!;
    const dir: string = instruction.slice(0, 1);
    let move: number = Number(instruction.slice(1));
    if (move > max) {
      move = move % 100;
    }
    if (dir === "R") {
      if (currPos + move > max) {
        currPos -= 100;
        currPos += move;
      } else {
        currPos += move;
      }
    } else {
      if (currPos - move < 0) {
        currPos += 100;
        currPos -= move;
      } else {
        currPos -= move;
      }
    }
    if (currPos === 0) {
      zeroCount++;
    }
  }

  return zeroCount;
}

async function main(): Promise<void> {
  const instructions = await loadInstructions();
  const result = solve(instructions);
  console.log("Answer:", result);
}

export { main };
