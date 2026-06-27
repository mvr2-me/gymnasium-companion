const fs = require("fs");
const path = require("path");

function walk(dir, files = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === "node_modules") continue;
      walk(full, files);
    } else if (entry.name.endsWith(".js")) {
      files.push(full);
    }
  }
  return files;
}

function checkBalance(src) {
  const pairs = { "(": ")", "[": "]", "{": "}" };
  const closers = { ")": "(", "]": "[", "}": "{" };
  const stack = [];
  let inStr = null; // ' " `
  let inLineComment = false;
  let inBlockComment = false;
  for (let i = 0; i < src.length; i++) {
    const c = src[i];
    const prev = src[i - 1];
    if (inLineComment) {
      if (c === "\n") inLineComment = false;
      continue;
    }
    if (inBlockComment) {
      if (c === "/" && prev === "*") inBlockComment = false;
      continue;
    }
    if (inStr) {
      if (c === inStr && prev !== "\\") inStr = null;
      continue;
    }
    if (c === "/" && src[i + 1] === "/") { inLineComment = true; i++; continue; }
    if (c === "/" && src[i + 1] === "*") { inBlockComment = true; i++; continue; }
    if (c === "'" || c === '"' || c === "`") { inStr = c; continue; }
    if (pairs[c]) stack.push(c);
    else if (closers[c]) {
      const top = stack.pop();
      if (top !== closers[c]) {
        return `Mismatch: expected closer for '${top}' but found '${c}' at index ${i}`;
      }
    }
  }
  if (stack.length) return `Unclosed: ${stack.join(",")}`;
  if (inStr) return `Unterminated string starting with ${inStr}`;
  return null;
}

const root = process.argv[2] || ".";
const files = walk(root);
let failed = 0;
for (const f of files) {
  const src = fs.readFileSync(f, "utf8");
  const err = checkBalance(src);
  if (err) {
    failed++;
    console.log("FAIL", f, "->", err);
  } else {
    console.log("OK  ", f);
  }
}
console.log(`\n${files.length} files, ${failed} failed.`);
