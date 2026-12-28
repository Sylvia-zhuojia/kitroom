import { readFileSync, writeFileSync, readdirSync } from "node:fs";
import { zipSync } from "fflate";

const read = (path) => readFileSync(path, "utf8");
const lock = JSON.parse(read("package-lock.json"));
const notices = [
  read("LICENSE"),
  read("licenses/character.txt"),
  read("licenses/photos.txt"),
];
for (const [path, info] of Object.entries(lock.packages)) {
  if (!path || info.dev) continue;
  const name = path.split("node_modules/").at(-1);
  const texts = readdirSync(path)
    .filter((file) => /^(license|licence|copyright|notice)/i.test(file))
    .sort()
    .map((file) => read(path + "/" + file));
  if (
    !texts.length &&
    name.startsWith("embla-carousel") &&
    info.version === "8.6.0"
  ) {
    // These exact MIT distributions omit LICENSE. Reproduce the upstream
    // copyright line from the package metadata and the matching MIT text.
    const { author, license } = JSON.parse(read(path + "/package.json"));
    if (!author || typeof author !== "string" || license !== "MIT")
      throw Error("Check Embla license");
    texts.push(
      read("LICENSE").replace(
        /^Copyright .*$/m,
        "Copyright (c) " + author + ".",
      ),
    );
  }
  if (!texts.length) throw Error("Missing license for " + name);
  // Offline distributions include the original notices verbatim.
  notices.push([name + " " + info.version, ...texts].join("\n\n"));
}
writeFileSync(
  "public/THIRD_PARTY_NOTICES.txt",
  notices.join("\n" + "=".repeat(72) + "\n\n"),
);

// Keep the archive independent of Git metadata, dependency trees, and local settings.
const files = [
  "package.json",
  "package-lock.json",
  "tsconfig.json",
  "vite.config.ts",
  "index.html",
  "LICENSE",
  "README.md",
  "AGENTS.md",
  ".gitignore",
  "Kitroom-prompts.md",
  "docs/preview.png",
  "public/rabbit-profile-icon.png",
  "public/rabbit-profile-avatar.webp",
  "public/rabbit-profile.webp",
  "licenses/character.txt",
  "licenses/photos.txt",
];
for (const folder of ["src", "scripts", "public/landscapes", "public/clips"]) {
  for (const file of readdirSync(folder, {
    recursive: true,
    withFileTypes: true,
  })) {
    if (
      file.isFile() &&
      !file.name.startsWith(".") &&
      /\.(tsx?|mjs|css|jpg|mp4|webp)$/.test(file.name)
    )
      files.push(file.parentPath + "/" + file.name);
  }
}
const entries = Object.fromEntries(
  files.map((file) => [
    "kitroom/" + file.replaceAll("\\", "/"),
    readFileSync(file),
  ]),
);
writeFileSync(
  "public/kitroom.zip",
  zipSync(entries, { level: 6, mtime: new Date(2026, 0, 1) }),
);
console.log(
  "Source archive:",
  files.length,
  "files. License sections:",
  notices.length,
);
