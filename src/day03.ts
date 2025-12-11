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

function maxVoltage(bank: string): number {
    let maxVal = 0
    for (let i = 0; i < bank.length; i++) {
        for (let j = i + 1; j < bank.length; j++) {
            const first = Number(bank[i]);
            const second = Number(bank[j]);
            let candidate = 10 * first + second;
            if (candidate > maxVal) {
                maxVal = candidate
            }
        }
    }
    return maxVal
}

function part1(input: string): number {
    const batteries = input.split('\n');
    let voltageSum = 0

    for (let i = 0; i < batteries.length; i++) {
        const battery = batteries[i];
        voltageSum += maxVoltage(battery)
    }

    return voltageSum;
}

export function maxVoltage2(bank: string): number {
    const limit = 12;
    const total = bank.length;
    let remove = total - limit;
    const stack: string[] = [];

    for (const char of bank) {
        while (remove > 0 && stack.length > 0 && stack[stack.length - 1] < char) {
            stack.pop();
            remove--
        }
        stack.push(char);
    }

    const resultDigit = stack.slice(0, limit);
    const resultString = resultDigit.join('');
    return Number(resultString)
}

function part2(input: string): number {
    const batteries = input.split('\n');
    let voltageSum = 0

    for (let i = 0; i < batteries.length; i++) {
        const battery = batteries[i];
        voltageSum += maxVoltage2(battery)
    }

    return voltageSum;
}

function main() {
    const day = 3;
    const input = readInput(day);

    const answer1 = part1(input);
    console.log(`Day ${day} - Part 1:`, answer1);

    const answer2 = part2(input);
    console.log(`Day ${day} - Part 2:`, answer2);
}

main();