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

function isInvalidId(id: number): boolean {
    const idString: string = String(id)
    const half: number = idString.length / 2;
    const left: string = idString.slice(0, half);
    const right: string = idString.slice(half);

    if (idString.length % 2 !== 0) {
        return false
    }
    return left === right
}

function part1(input: string): number {
    const idRange: string[] = input.split(',');
    let invalidSum = 0;

    for (let i: number = 0; i < idRange.length; i++) {
        let [first, last] = idRange[i].split('-')
        const id1: number = parseInt(first);
        const id2: number = parseInt(last);

        for (let id = id1; id <= id2; id++) {
            if (isInvalidId(id)) {
                invalidSum += id
            }
        }
    }
    return invalidSum;
}

function isInvalidId2(id: number): boolean {
    const idString = String(id)
    const len = idString.length;

    for (let i = 1; i <= Math.floor(len / 2); i++) {
        if (len % i !== 0) {
            continue;
        }
        const pattern = idString.slice(0, i);
        let isRepeat = true;
        for (let j = i; j < len; j += i) {
            const group = idString.slice(j, j + i)
            if (group !== pattern) {
                isRepeat = false
                break
            }
        }
        if (isRepeat) {
            return true
        }
    }
    return false
}

function part2(input: string): number {
    const idRange: string[] = input.split(',');
    let invalidSum = 0;

    for (let i: number = 0; i < idRange.length; i++) {
        let [first, last] = idRange[i].split('-')
        const id1: number = parseInt(first);
        const id2: number = parseInt(last);

        for (let id = id1; id <= id2; id++) {
            if (isInvalidId2(id)) {
                invalidSum += id
            }
        }
    }
    return invalidSum;
}

function main() {
    const day = 2;
    const input = readInput(day);

    const answer1 = part1(input);
    console.log(`Day ${day} - Part 1:`, answer1);

    const answer2 = part2(input);
    console.log(`Day ${day} - Part 2:`, answer2);
}

main();