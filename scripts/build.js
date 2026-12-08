
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const dist = path.join(root, "dist");

console.log("Mini Task Manager build elindult...");

// Korábbi build törlése
fs.rmSync(dist, { recursive: true, force: true });

// Build mappa létrehozása
fs.mkdirSync(dist, { recursive: true });

// HTML fájl másolása
fs.copyFileSync(
    path.join(root, "index.html"),
    path.join(dist, "index.html")
);

// Forrásfájlok másolása
fs.cpSync(
    path.join(root, "src"),
    path.join(dist, "src"),
    { recursive: true }
);

console.log("Build sikeresen befejezve!");
console.log("Telepítheto alkalmazas: dist/");
