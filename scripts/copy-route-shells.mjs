import { copyFileSync } from "node:fs";
for (const name of [
  "about",
  "admissions",
  "academics",
  "student-life",
  "news",
  "contact",
])
  copyFileSync("dist/index.html", `dist/${name}.html`);
console.log("Created direct-entry shells for all seven React routes.");
