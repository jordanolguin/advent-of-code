import {describe, it} from "node:test";
import assert from "node:assert";
import {maxVoltage2} from "./day03";

describe("day03 tests", () => {
    [
        {
            name: "testMaxVoltage2",
            input: "987654321111111",
            expected: 987654321111,
        }
    ].forEach(({ name, input, expected }) => {
        it(name, () => {
            assert.strictEqual(maxVoltage2(input), expected)
        })
    })
})