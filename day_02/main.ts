import { readInputData } from "../readFile";

async function loadProductIds() {
  const rawData = await readInputData("day_02/input.txt");

  return rawData.split(",");
}

function toJaggedArray(arr: string[]) {
  return arr.map((el) => el.split("-").map(a => +a))
}

export function solve(productIds: string[]) {
  const invalidIds: number[] = [];

  // e.g. [[95,115],...]
  const idRanges = toJaggedArray(productIds);

  for (const range of idRanges) {
    let [lower, upper] = range;

    if (!lower || !upper) break;

    for (let i = lower; i <= upper; i++) {
      let asString = i.toString();
      let isEven = asString.length % 2 == 0;

      if (isEven) {
        console.log("even num, splitting ", i);
        let div = asString.length / 2;
        let chunkA = asString.substring(0, div);
        let chunkB = asString.substring(div, asString.length);
        console.log("chunkA", chunkA)
        console.log("chunkB", chunkB)

        if (chunkA === chunkB) {
          invalidIds.push(i)
        }
      }

    }


  }
  console.log(invalidIds)
  return invalidIds.reduce((a, b) => a + b, 0)
}

export async function main() {
  const productIds = await loadProductIds();
  const result = solve(productIds);
  console.log("Answer: ", result);
}