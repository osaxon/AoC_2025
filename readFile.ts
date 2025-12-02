import { readFile } from "node:fs/promises";
import { resolve } from "node:path";

export async function readInputData(path: string): Promise<string> {
  try {
    const filePath = resolve(path);

    const content = await readFile(filePath, { encoding: "utf8" });
    return content;
  } catch (error) {
    console.error(error);
    throw error;
  }
}