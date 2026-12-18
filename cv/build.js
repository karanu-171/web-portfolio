// Prints cv/cv.html to cv/John_Karanu_CV.pdf with headless Chrome.
// Usage: node cv/build.js   (set CHROME_PATH if Chrome lives elsewhere)
const { execFileSync } = require("child_process");
const path = require("path");

const chrome =
  process.env.CHROME_PATH || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const src = path.join(__dirname, "cv.html");
const out = path.join(__dirname, "John_Karanu_CV.pdf");

execFileSync(chrome, [
  "--headless=new",
  "--disable-gpu",
  "--no-pdf-header-footer",
  "--virtual-time-budget=5000",
  `--print-to-pdf=${out}`,
  `file://${src}`,
], { stdio: "ignore" });

console.log(`Wrote ${out}`);
