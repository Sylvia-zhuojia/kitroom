import { readdirSync, readFileSync, writeFileSync } from "node:fs";
const bytes = (path) => readFileSync("dist/" + path);
const data = (path, type) =>
  "data:" + type + ";base64," + bytes(path).toString("base64");
let html = bytes("index.html").toString();
const js = html.match(/<script [^>]*src="\.\/([^"]+\.js)"[^>]*><\/script>/);
const css = html.match(/<link [^>]*href="\.\/([^"]+\.css)"[^>]*>/);
if (!js || !css) throw Error("Expected one script and one stylesheet");
const code = bytes(js[1]).toString();
const embedded = {
  "rabbit-icon.png": data("rabbit-icon.png", "image/png"),
  "rabbit-avatar.webp": data("rabbit-avatar.webp", "image/webp"),
  "rabbit-seated.webp": data("rabbit-seated.webp", "image/webp"),
  "kitroom.zip": data("kitroom.zip", "application/zip"),
  notices: bytes("THIRD_PARTY_NOTICES.txt").toString(),
};
for (const file of ["peaks", "lake", "dunes"]) {
  const path = "landscapes/" + file + ".jpg";
  embedded[path] = data(path, "image/jpeg");
}
for (const file of readdirSync("dist/clips")) {
  if (!/\.(mp4|webp)$/.test(file)) continue;
  const path = "clips/" + file;
  embedded[path] = data(
    path,
    file.endsWith(".mp4") ? "video/mp4" : "image/webp",
  );
}
html = html.replace(
  "</head>",
  () =>
    '<script type="application/json" id="embedded">' +
    JSON.stringify(embedded).replaceAll("<", "\\u003c") +
    "</script></head>",
);
html = html
  .replace("./rabbit-icon.png", data("rabbit-icon.png", "image/png"))
  .replace(css[0], () => "<style>" + bytes(css[1]) + "</style>")
  .replace(
    js[0],
    () =>
      '<script type="module">' +
      code.replace(/<\/script/gi, "<\\/script") +
      "</script>",
  );
writeFileSync("dist/Kitroom.html", html);
