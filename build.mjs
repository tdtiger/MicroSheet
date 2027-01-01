import { readFile, writeFile } from "node:fs/promises";

const source = await readFile("microsheet.html", "utf8");

let html = source;

if(process.argv.includes("--minify")){
    const { minify } = await import("terser");
    const script = /<script>([\s\S]*?)<\/script>/;
    const js = html.match(script)[1];
    const result = await minify(js, { toplevel: true, ecma: 2021 });

    html = html.replace(script, () => "<script>" + result.code + "</script>");
}

html = html.split(/\r?\n/).map(line => line.trim()).filter(Boolean).join("\n");

const bytes = Buffer.byteLength(html);
console.log(Buffer.byteLength(source), "→", bytes, "bytes");

if(process.argv.includes("--write")){
    await writeFile("microsheet.min.html", html, { flag: "wx" });
}
