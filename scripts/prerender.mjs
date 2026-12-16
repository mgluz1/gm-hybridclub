// Injeta o HTML pré-renderizado e embute o CSS no index.html do build.
import { readFileSync, writeFileSync, rmSync } from "node:fs";
import { join } from "node:path";

const dist = "dist";
const { render } = await import(new URL("../dist-ssr/entry-server.js", import.meta.url));
let html = readFileSync(join(dist, "index.html"), "utf8");
html = html.replace('<div id="root"></div>', `<div id="root">${render()}</div>`);
html = html.replace(/<link rel="stylesheet"[^>]*href="(\/assets\/[^"]+\.css)"[^>]*>/, (_, href) => `<style>${readFileSync(join(dist, href), "utf8")}</style>`);
writeFileSync(join(dist, "index.html"), html);
rmSync("dist-ssr", { recursive: true, force: true });
console.log("prerender ok:", (html.length / 1024).toFixed(1), "KB");
