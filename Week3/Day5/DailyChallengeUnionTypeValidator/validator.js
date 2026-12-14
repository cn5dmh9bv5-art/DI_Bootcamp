"use strict";
// ==========================================================
// Week 3 - Day 5 - Daily Challenge: Union Type Validator
// ==========================================================
function validateUnionType(value, allowedTypes) {
    // typeof null is "object", so null is handled as its own type
    const valueType = value === null ? "null" : Array.isArray(value) ? "array" : typeof value;
    for (const allowedType of allowedTypes) {
        if (valueType === allowedType) {
            return true;
        }
    }
    return false;
}
// Demonstration with different variables
const age = 25;
const userName = "Alice";
const isActive = true;
const scores = [10, 20, 30];
const nothing = null;
console.log(validateUnionType(age, ["number", "string"])); // true
console.log(validateUnionType(userName, ["number", "string"])); // true
console.log(validateUnionType(isActive, ["number", "string"])); // false
console.log(validateUnionType(scores, ["array"])); // true
console.log(validateUnionType(scores, ["object"])); // false
console.log(validateUnionType(nothing, ["null", "undefined"])); // true
console.log(validateUnionType(undefined, ["string"])); // false
