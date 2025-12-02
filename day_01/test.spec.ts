import { readInputData } from "../readFile";
import { solve } from "./main";

describe("Day 1 Tests", () => {
  test("readInputData should read file content", async () => {
    const content = await readInputData("day_01/input.txt");
    expect(content).toBeDefined();
    expect(typeof content).toBe("string");
    expect(content.length).toBeGreaterThan(0);
  });

  test("solve function should work with test data", () => {
    const testInstructions = [
      "L68",
      "L30",
      "R48",
      "L5",
      "R60",
      "L55",
      "L1",
      "L99",
      "R14",
      "L82"
    ];

    const result = solve(testInstructions);
    expect(result).toBe(3);
  });

  test("solve function should handle edge cases", () => {
    expect(solve([])).toBe(0);

    expect(solve(["L50"])).toBe(1);

    expect(solve(["R50"])).toBe(1);
  });

  test("handles big numbers", () => {
    const data = ["R250", "L340", "R10", "L999"];

    const result = solve(data)
    expect(result).toBe(1)
  })
});