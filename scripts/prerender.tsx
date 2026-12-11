import { readFile, writeFile } from "node:fs/promises";
import { renderToString } from "react-dom/server";
import App from "../src/App";

const file = new URL("../dist/index.html", import.meta.url);
const html = await readFile(file, "utf8");
const slot = '<div id="root"></div>';

if (!html.includes(slot)) {
  throw new Error("Vite output is missing the prerender root.");
}

// Use the same initial year in the HTML and in the browser for hydration.
const year = new Date().getFullYear();
const markup = renderToString(<App initialYear={year} />);
await writeFile(file, html.replace(slot, () => `<div id="root" data-prerender-year="${year}">${markup}</div>`));

console.log("Prerendered dist/index.html");