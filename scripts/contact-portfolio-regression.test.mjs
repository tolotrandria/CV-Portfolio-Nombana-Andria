import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const mainScript = await readFile(new URL("../src/scripts/main.js", import.meta.url), "utf8");
const styles = await readFile(new URL("../src/styles/styles.css", import.meta.url), "utf8");
const baseHeaderStyles = styles.match(/\.site-header\s*\{([^}]*)\}/)?.[1] || "";

assert.match(
  mainScript,
  /https:\/\/mail\.google\.com\/mail\/\?view=cm&fs=1/,
  "The prepared email action should open a visible Gmail compose screen."
);

assert.match(
  mainScript,
  /class="portfolio-work-details"/,
  "Complete translation samples should be available in expandable panels."
);

assert.doesNotMatch(
  mainScript,
  /<summary>\$\{t\.portfolio\.excerpt\}<\/summary>/,
  "Interpretation and teaching cards should not show empty format panels."
);

assert.match(
  baseHeaderStyles,
  /overflow:\s*visible;/,
  "The mobile navigation must be allowed to extend below the sticky header."
);

console.log("Contact and portfolio regressions are covered.");
