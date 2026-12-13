// ==========================================================
// Week 2 - Day 1 - Daily challenge: Not Bad
// ==========================================================

function notBad(sentence) {
  const wordNot = sentence.indexOf("not");
  const wordBad = sentence.indexOf("bad");

  // "bad" must exist, "not" must exist, and "bad" must come after "not"
  if (wordNot !== -1 && wordBad !== -1 && wordBad > wordNot) {
    return sentence.slice(0, wordNot) + "good" + sentence.slice(wordBad + "bad".length);
  }
  return sentence;
}

const sentence = "The movie is not that bad, I like it";
console.log(notBad(sentence)); // The movie is good, I like it

// Examples from the instructions
console.log(notBad("This dinner is not that bad ! You cook well")); // This dinner is good ! You cook well
console.log(notBad("This movie is not so bad !"));                  // This movie is good !
console.log(notBad("This dinner is bad !"));                        // This dinner is bad !
