import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { presets, effectKey } from "./src/workbench/effects.ts";
import { readFileSync, statSync } from "node:fs";
const { dependencies } = JSON.parse(
  readFileSync(new URL("./package.json", import.meta.url), "utf8"),
);

function verifyClips() {
  for (const [family, block] of Object.entries(presets)) {
    for (const line of block.split("\n")) {
      const key = effectKey(family, line.split("|")[0]);
      for (const ext of ["mp4", "webp"]) {
        const path = "public/clips/" + key + "." + ext;
        const file = statSync(path, { throwIfNoEntry: false });
        if (!file?.isFile() || !file.size)
          throw Error("Missing preview: " + path);
      }
    }
  }
}

export default defineConfig(({ mode, command }) => {
  if (command === "build") verifyClips();
  const pages = mode === "pages";
  return {
    base: "./",
    plugins: [
      react(),
      pages && {
        name: "kitroom-external-calendar-style",
        enforce: "pre",
        transform(code, id) {
          if (id.endsWith("/Calendar.tsx"))
            return code.replace('import "react-day-picker/style.css";', "");
        },
      },
    ],
    build: pages
      ? {
          outDir: "site",
          copyPublicDir: false,
          modulePreload: false,
          rolldownOptions: {
            external: (id) =>
              Object.keys(dependencies).some(
                (name) => id === name || id.startsWith(name + "/"),
              ),
          },
        }
      : {},
  };
});
