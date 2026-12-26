import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { readFileSync } from "node:fs";
const { dependencies } = JSON.parse(
  readFileSync(new URL("./package.json", import.meta.url), "utf8"),
);

export default defineConfig(({ mode }) => {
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
