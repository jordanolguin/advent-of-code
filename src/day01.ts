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
    let startingPosition = 50;
    let zeroCount: number = 0;
    const moves: string[] = input.split('\n');

    for (let i: number = 0; i < moves.length; i++) {
        const currentMove: string = moves[i];
        const direction: string = currentMove[0];
        const value: number = parseInt(currentMove.slice(1));

        if (direction === 'R') {
            startingPosition = startingPosition + value;
        }

        if (direction === 'L') {
            startingPosition = startingPosition - value;
        }

        startingPosition = ((startingPosition % 100) +100) % 100;

        if (startingPosition === 0) {
            zeroCount++
        }
    }

    return zeroCount;
}

function part2(input: string): number {
    let startingPosition = 50;
    let zeroCount = 0;
    const moves: string[] = input.split('\n');

    for (let i: number = 0; i < moves.length; i++) {
        const currentMove: string = moves[i];
        const direction: string = currentMove[0];
        const value: number = parseInt(currentMove.slice(1));
        const click = direction === 'R' ? 1 : -1;

        for (let j: number = 0; j < value; j++) {
            startingPosition = startingPosition + click;
            startingPosition = ((startingPosition % 100) +100) % 100;

            if (startingPosition === 0) {
                zeroCount++
            }
        }
    }

    return zeroCount;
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
