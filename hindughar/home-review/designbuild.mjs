import {
  existsSync as exists,
  readFileSync as read,
  writeFileSync as write,
} from "node:fs";
import { build } from "esbuild";
const code = await build({
  entryPoints: ["Design.tsx"],
  bundle: true,
  write: false,
  minify: true,
  define: { "process.env.NODE_ENV": '"production"' },
});
const font = (n, r) =>
  "data:font/woff2;base64," +
  read(
    (exists("node_modules/@fontsource-variable")
      ? "node_modules/"
      : "../node_modules/") +
      "@fontsource-variable/" +
      n +
      "/files/" +
      n +
      "-" +
      r +
      "-wght-normal.woff2",
  ).toString("base64");
const css = read("design.css", "utf8")
  .replace("DMFONT", font("dm-sans", "latin"))
  .replace("HIFONT", font("noto-sans-devanagari", "devanagari"));
write(
  "HinduGhar-UX.html",
  '<!DOCTYPE html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><title>HinduGhar · Ayodhya pilot</title><style>' +
    css +
    '</style><div id="app"></div><script>' +
    code.outputFiles[0].text +
    "</script></html>",
);
