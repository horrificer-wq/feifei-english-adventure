import { cpSync } from "node:fs";
import { resolve } from "node:path";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [{
    name: "storybook-word-art",
    apply: "build",
    // Word and mascot URLs are constructed at runtime; Vite cannot discover them
    // while bundling JavaScript. Keep their URLs identical in dev and dist.
    writeBundle(output) {
      for (const folder of ["words", "mascots"]) {
        cpSync(resolve("assets", folder), resolve(output.dir, "assets", folder), { recursive: true });
      }
    }
  }]
});
