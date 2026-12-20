// Generates assets/Dripar_Gupta_Resume.pdf from resume.html using headless Chrome.
// Used by .github/workflows/resume-pdf.yml; can also be run locally:
//   npm install puppeteer-core && node scripts/generate-resume-pdf.js
const path = require('path');
const { pathToFileURL } = require('url');
const puppeteer = require('puppeteer-core');

const ROOT = path.resolve(__dirname, '..');
const INPUT = path.join(ROOT, 'resume.html');
const OUTPUT = path.join(ROOT, 'assets', 'Dripar_Gupta_Resume.pdf');
const CHROME = process.env.CHROME_PATH || '/usr/bin/google-chrome';

(async () => {
  const browser = await puppeteer.launch({
    executablePath: CHROME,
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  });
  try {
    const page = await browser.newPage();
    await page.goto(pathToFileURL(INPUT).href, { waitUntil: 'networkidle0', timeout: 60000 });
    await page.emulateMediaType('print');
    await page.evaluate(() => document.fonts.ready);
    await page.pdf({
      path: OUTPUT,
      format: 'A4',
      printBackground: true,
      preferCSSPageSize: true,
      displayHeaderFooter: false,
    });
    console.log('PDF Regenerated: ' + path.relative(ROOT, OUTPUT));
  } finally {
    await browser.close();
  }
})().catch((err) => {
  console.error(err);
  process.exit(1);
});
