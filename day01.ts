import { readFileSync } from "node:fs";

let sample_case = `
  57
  57
  55
  57
  76
  78
  57
  45
  43
  78
  43
  76
  43
  78
  57
  45
  57
  76
  43
  43
  76
`

const input = readFileSync("day01.txt", "utf8");

const lines : number[] = input
  .split(/\r?\n/)
  .map(line => line.trim())
  .filter(line => line.length > 0)
  .map(line => Number(line))

const counts = new Map<number, number>();

for (const n of lines) {
  const current = counts.get(n) ?? 0;
  counts.set(n, current + 1);
}

function multiplyFirstThreeKeys(map: Map<number, number>): number {
  let result = 1;
  let counter = 0;
  for (const k of map.keys()) {
    if (counter > 2) break;
    result *= k;
    counter += 1;
  }
  return result;
}

const mostFrequent = new Map([...counts].sort((a, b) => b[1] - a[1]));
const leastFrequent = new Map([...counts].sort((a, b) => a[1] - b[1]));

const star1 = multiplyFirstThreeKeys(mostFrequent);
const star2 = multiplyFirstThreeKeys(leastFrequent);

console.log(star1, star2)