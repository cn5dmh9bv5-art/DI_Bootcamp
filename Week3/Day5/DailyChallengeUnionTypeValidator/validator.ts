// ==========================================================
// Week 3 - Day 5 - Daily Challenge: Union Type Validator
// ==========================================================

function validateUnionType(value: any, allowedTypes: string[]): boolean {
  // typeof null is "object", so null is handled as its own type
  const valueType: string = value === null ? "null" : Array.isArray(value) ? "array" : typeof value;

  for (const allowedType of allowedTypes) {
    if (valueType === allowedType) {
      return true;
    }
  }
  return false;
}

// Demonstration with different variables
const age: number | string = 25;
const userName: string | number = "Alice";
const isActive: boolean = true;
const scores: number[] = [10, 20, 30];
const nothing: null = null;

console.log(validateUnionType(age, ["number", "string"]));      // true
console.log(validateUnionType(userName, ["number", "string"])); // true
console.log(validateUnionType(isActive, ["number", "string"])); // false
console.log(validateUnionType(scores, ["array"]));              // true
console.log(validateUnionType(scores, ["object"]));             // false
console.log(validateUnionType(nothing, ["null", "undefined"])); // true
console.log(validateUnionType(undefined, ["string"]));          // false
