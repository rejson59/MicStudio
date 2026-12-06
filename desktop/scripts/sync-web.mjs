import { cp, copyFile, mkdir } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const desktopDir = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const repoDir = resolve(desktopDir, "..");
const webDir = resolve(desktopDir, "web");

await mkdir(webDir, { recursive: true });
for (const file of ["index.html", "app.css", "pitch-correction-worklet-v5.js"]) {
  await copyFile(resolve(repoDir, file), resolve(webDir, file));
}
await cp(resolve(repoDir, "vendor/tunelet"), resolve(webDir, "vendor/tunelet"), {
  recursive: true,
  force: true,
});
console.log("Synced the current MicStudio web UI and its local worklet assets.");
