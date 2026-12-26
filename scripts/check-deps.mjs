// Read-only. Run before editing a demo. Never accepts package names from a page.
import { readFileSync } from "node:fs";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
const run = promisify(execFile);
const packages = JSON.parse(readFileSync("package.json", "utf8")).dependencies;
const meta = (name) =>
  JSON.parse(readFileSync("node_modules/" + name + "/package.json", "utf8"));
for (const name of Object.keys(packages)) {
  const installed = meta(name);
  const { stdout } = await run(process.execPath, [
    process.env.npm_execpath,
    "view",
    name + "@latest",
    "version",
    "--json",
    "--registry=https://registry.npmjs.org/",
  ]);
  const current = JSON.parse(stdout);
  const typesName = ["react", "react-dom"].includes(name)
    ? "@types/" + name
    : name;
  const entry = meta(typesName);
  const files = [entry.types || entry.typings || "index.d.ts"];
  if (name === "@dnd-kit/react") files.push("sortable.d.ts");
  if (name === "react-day-picker") files.push("dist/esm/types/props.d.ts");
  if (name === "@tanstack/react-table") files.push("dist/useTable.d.ts");
  if (name === "embla-carousel-react")
    files.push("components/useEmblaCarousel.d.ts");
  if (name === "react-dom") files.push("client.d.ts");
  if (name === "radix-ui") {
    for (const primitive of [
      "slider",
      "switch",
      "radio-group",
      "checkbox",
      "progress",
      "toggle-group",
      "toggle",
      "tabs",
      "accordion",
      "collapsible",
      "scroll-area",
    ]) {
      const path =
        "node_modules/@radix-ui/react-" +
        primitive +
        "/dist/" +
        primitive +
        ".d.ts";
      if (!readFileSync(path, "utf8").length)
        throw Error("Empty declaration " + path);
    }
  }
  console.log(name, "installed", installed.version, "latest", current);
  for (const file of files) {
    const path = "node_modules/" + typesName + "/" + file;
    const contents = readFileSync(path, "utf8");
    if (!contents.trim()) throw Error("Empty declaration " + path);
    console.log(" ", path, contents.length, "characters");
  }
  if (installed.version !== current) {
    console.warn("Review release notes and compatibility for", name);
    process.exitCode = 1;
  }
}
