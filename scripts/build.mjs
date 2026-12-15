import { access, mkdir, cp } from "node:fs/promises";
import { spawnSync } from "node:child_process";

const files = ["index.html", "styles.css", "src/alarm.js", "src/main.js"];
for (const file of files) await access(file);
for (const file of ["src/alarm.js", "src/main.js"]) {
  const result = spawnSync(process.execPath, ["--check", file], { stdio: "inherit" });
  if (result.status !== 0) process.exit(result.status ?? 1);
}
await mkdir("dist/src", { recursive: true });
await cp("index.html", "dist/index.html");
await cp("styles.css", "dist/styles.css");
await cp("src/alarm.js", "dist/src/alarm.js");
await cp("src/main.js", "dist/src/main.js");
console.log("Built static app into dist/");
