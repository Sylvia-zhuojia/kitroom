import { cpSync, readFileSync, writeFileSync } from "node:fs";
const read = (path) => readFileSync(path, "utf8");
const { dependencies } = JSON.parse(read("package.json"));
const imports = {};
const licenses = [];
for (const [name, version] of Object.entries(dependencies)) {
  const spec = name + "@" + version;
  const meta = JSON.parse(read("node_modules/" + name + "/package.json"));
  if (meta.version !== version) throw Error("Unpinned package " + name);
  licenses.push(spec + "  " + meta.license);
  // Keep the drag provider and sortable hooks on a shared module graph.
  const query =
    name === "react"
      ? "?target=es2022"
      : "?target=es2022&external=react,react-dom" +
        (name === "@dnd-kit/react" ? "" : "&bundle");
  const parts = {
    react: "/jsx-runtime",
    "react-dom": "/client",
    "@dnd-kit/react": "/sortable",
    "react-day-picker": "/locale",
  };
  for (const suffix of ["", parts[name]].filter((x) => x != null)) {
    imports[name + suffix] = "https://esm.sh/" + spec + suffix + query;
  }
}
const css =
  "https://cdn.jsdelivr.net/npm/react-day-picker@" +
  dependencies["react-day-picker"] +
  "/src/style.css";
const header = [
  '<link rel="preconnect" href="https://esm.sh" crossorigin>',
  '<link rel="stylesheet" href="' + css + '">',
  '<script type="importmap">' + JSON.stringify({ imports }) + "</script>",
].join("\n");
const html = read("site/index.html").replace("<title>", header + "\n<title>");
writeFileSync("site/index.html", html);
for (const path of [
  "landscapes",
  "clips",
  "rabbit-profile-icon.png",
  "rabbit-profile-avatar.webp",
  "rabbit-profile.webp",
  "kitroom.zip",
])
  cpSync("public/" + path, "site/" + path, { recursive: true });
writeFileSync(
  "site/THIRD_PARTY_NOTICES.txt",
  [
    read("LICENSE"),
    read("licenses/character.txt"),
    read("licenses/photos.txt"),
    "本网站从公共 CDN 加载以下 npm 包。对应版权和许可文本随各上游包提供。",
    ...licenses,
  ].join("\n"),
);
writeFileSync("site/.nojekyll", "");
