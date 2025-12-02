import { readFile } from "node:fs/promises";
import { resolve } from "node:path";

type TwoDigit = `${0}${1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9}` | `${1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9}${0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9}`;
type ValidPaths = `day_${TwoDigit}/input.txt`;

export async function readInputData(path: ValidPaths): Promise<string> {
  try {
    const filePath = resolve(path);

    const content = await readFile(filePath, { encoding: "utf8" });
    return content;
  } catch (error) {
    console.error(error);
    throw error;
  }
}
