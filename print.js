// Turns docs/grammar.html into docs/grammar.pdf. Run after build.js when the sheet changes. Needs Playwright.
const { chromium } = require('playwright'), p = require('path');
(async () => { const b = await chromium.launch(), g = await b.newPage(); await g.goto('file://' + p.join(__dirname, 'docs/grammar.html'), { waitUntil: 'networkidle' }); await g.evaluate(() => document.fonts.ready); await g.pdf({ path: p.join(__dirname, 'docs/grammar.pdf'), preferCSSPageSize: true, printBackground: true, tagged: true }); await b.close(); })();
