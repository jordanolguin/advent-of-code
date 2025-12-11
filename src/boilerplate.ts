import { readFileSync } from "fs";
import path from "path";

function readInput(day: number): string {
    const filePath = path.join(
        __dirname,
        "..",
        "inputs",
        `day${day.toString().padStart(2, "0")}.txt`
    );

    return readFileSync(filePath, "utf-8").trimEnd();
}

function part1(input: string): number {
    // TODO: implement puzzle logic for part 1
    console.log("Part 1 not implemented yet.");
    return 0;
}

function part2(input: string): number {
    // TODO: implement puzzle logic for part 2
    console.log("Part 2 not implemented yet.");
    return 0;
}

function main() {
    const day = 1;
    const input = readInput(day);

    const answer1 = part1(input);
    console.log(`Day ${day} - Part 1:`, answer1);

    const answer2 = part2(input);
    console.log(`Day ${day} - Part 2:`, answer2);
}

main();