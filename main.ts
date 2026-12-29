import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const inputName = readdirSync("/input")[0];
const text = readFileSync("/input/" + inputName, "utf8");
const lines = text === "" ? [] : text.split("\n");
// Every line ends with an LF, so the split leaves one trailing empty piece
// that is the final terminator, not another line; an empty last line still
// survives as the piece before it.
if (lines.length > 0) lines.pop();

const closingFor: Record<string, string> = { "(": ")", "[": "]", "{": "}" };
const answers: string[] = [];

for (const line of lines) {
  const stack: string[] = [];
  let balanced = true;
  for (const character of line) {
    if (character === "(" || character === "[" || character === "{") {
      stack.push(closingFor[character]);
    } else if (character === ")" || character === "]" || character === "}") {
      if (stack.pop() !== character) {
        balanced = false;
        break;
      }
    }
  }
  if (stack.length !== 0) balanced = false;
  answers.push(balanced ? "true" : "false");
}

const outputName = inputName.slice(0, -3) + ".out";
writeFileSync("/output/" + outputName, answers.length ? answers.join("\n") + "\n" : "", "utf8");
