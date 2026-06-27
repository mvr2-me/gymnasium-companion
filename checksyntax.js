const babel = require("@babel/core");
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

const root = process.argv[2] || ".";
const files = walk(root);
let failed = 0;
for (const f of files) {
  try {
    babel.transformFileSync(f, {
      presets: ["@babel/preset-env", "@babel/preset-react"],
      filename: f,
    });
    console.log("OK   ", f);
  } catch (e) {
    failed++;
    console.log("FAIL ", f);
    console.log("     ", e.message.split("\n")[0]);
  }
}
console.log(`\n${files.length} files checked, ${failed} failed.`);
process.exit(failed ? 1 : 0);
