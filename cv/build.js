// Prints the CV and cover letter to PDF with headless Chrome.
// Usage: node cv/build.js   (set CHROME_PATH if Chrome lives elsewhere)
import { execFileSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const dir = path.dirname(fileURLToPath(import.meta.url));
const chrome =
  process.env.CHROME_PATH || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";

const docs = [
  ["cv.html", "John_Karanu_CV.pdf"],
  ["cover-letter.html", "John_Karanu_Cover_Letter.pdf"],
];

for (const [html, pdf] of docs) {
  const out = path.join(dir, pdf);
  execFileSync(
    chrome,
    [
      "--headless=new",
      "--disable-gpu",
      "--no-pdf-header-footer",
      "--virtual-time-budget=5000",
      `--print-to-pdf=${out}`,
      `file://${path.join(dir, html)}`,
    ],
    { stdio: "ignore" }
  );
  console.log(`Wrote ${out}`);
}
