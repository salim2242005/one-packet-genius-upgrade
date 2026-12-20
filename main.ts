import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Whisk an egg yolk with the seasoning packet and a spoon of Kewpie mayo, then toss in the hot noodles for a silky, glossy, ramen-shop sauce clinging to every strand.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
