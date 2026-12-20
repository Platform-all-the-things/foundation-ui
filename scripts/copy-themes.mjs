import { copyFileSync, mkdirSync } from "node:fs";
import { resolve } from "node:path";

const themesDir = resolve("dist", "themes");
mkdirSync(themesDir, { recursive: true });
for (const theme of ["canopy", "coral"]) {
  copyFileSync(
    resolve("src", "styles", "themes", `${theme}.css`),
    resolve(themesDir, `${theme}.css`),
  );
}
