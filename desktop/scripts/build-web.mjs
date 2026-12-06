import { cp, mkdir, rm } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const desktopDir = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const webDir = resolve(desktopDir, "web");
const distDir = resolve(desktopDir, "dist");

await rm(distDir, { recursive: true, force: true });
await mkdir(distDir, { recursive: true });
await cp(webDir, distDir, { recursive: true });
console.log("Built the static MicStudio frontend for Tauri.");
