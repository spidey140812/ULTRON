// Copies the build output next to the source so the project stays a single folder.
import { copyFileSync, readdirSync, rmSync } from "node:fs";
for (const f of readdirSync("dist")) copyFileSync(`dist/${f}`, f === "index.html" ? "app.html" : f);
rmSync("dist", { recursive: true });
