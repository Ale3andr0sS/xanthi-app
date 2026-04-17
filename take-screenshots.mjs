import puppeteer from 'puppeteer';
import { setTimeout } from 'timers/promises';
import path from 'path';

const SCREENSHOTS_DIR = path.join(process.cwd(), '..', 'screenshots');
const URL = 'http://localhost:3000';
const WIDTH = 430;
const HEIGHT = 932;

async function takeScreenshots() {
  const browser = await puppeteer.launch({ headless: true, args: ['--no-sandbox'] });
  const page = await browser.newPage();
  await page.setViewport({ width: WIDTH, height: HEIGHT, deviceScaleFactor: 2 });

  // Inject CSS to remove device frame
  const ssCSS = `
    .min-h-screen { background: none !important; padding: 0 !important; display: block !important; }
    .min-h-screen > div {
      max-width: 100% !important; width: 100% !important;
      height: 100vh !important; max-height: 100vh !important;
      border-radius: 0 !important; border: none !important; box-shadow: none !important;
    }
    .min-h-screen > div > div.absolute { display: none !important; }
    .min-h-screen > div > div[class*="h-\\\\[52px\\\\]"] { height: 20px !important; }
  `;

  async function injectCSS() {
    await page.addStyleTag({ content: ssCSS });
  }

  // 1. Login screen
  console.log('1. Login screen...');
  await page.goto(URL, { waitUntil: 'networkidle0' });
  await setTimeout(3500); // Wait for splash to finish
  await injectCSS();
  await setTimeout(500);
  await page.screenshot({ path: path.join(SCREENSHOTS_DIR, '01-login.png'), type: 'png' });

  // 2. Click login
  console.log('2. Logging in...');
  await page.click('button');
  await setTimeout(2000);
  await injectCSS();
  await setTimeout(1000);

  // 3. Parking map
  console.log('3. Parking map...');
  await page.screenshot({ path: path.join(SCREENSHOTS_DIR, '02-parking.png'), type: 'png' });

  // 4. Click a marker to book - simulate by clicking a green spot via JS
  console.log('4. Booking...');
  await page.evaluate(() => {
    const paths = document.querySelectorAll('path.leaflet-interactive');
    for (const p of paths) {
      if (p.getAttribute('fill') === '#22c55e') {
        const rect = p.getBoundingClientRect();
        p.dispatchEvent(new MouseEvent('click', { bubbles: true, clientX: rect.left + rect.width/2, clientY: rect.top + rect.height/2, view: window }));
        break;
      }
    }
  });
  await setTimeout(500);
  // Find and click the book button in popup
  const bookBtn = await page.$('#book-A-01');
  if (bookBtn) {
    await bookBtn.click();
    await setTimeout(1000);
    await page.screenshot({ path: path.join(SCREENSHOTS_DIR, '03-parking-booking.png'), type: 'png' });

    // Arrive
    const buttons = await page.$$('button');
    for (const b of buttons) {
      const text = await page.evaluate(el => el.textContent, b);
      if (text.includes('Προσομοίωση')) {
        await b.click();
        break;
      }
    }
    await setTimeout(1000);
  } else {
    // Just take the map screenshot again
    await page.screenshot({ path: path.join(SCREENSHOTS_DIR, '03-parking-booking.png'), type: 'png' });
  }

  // 5. Reports list - click tab
  console.log('5. Reports list...');
  const tabs = await page.$$('nav button');
  if (tabs[1]) await tabs[1].click();
  await setTimeout(1000);
  await page.screenshot({ path: path.join(SCREENSHOTS_DIR, '04-reports.png'), type: 'png' });

  // 6. Report detail - click first report
  console.log('6. Report detail...');
  const reportCards = await page.$$('[class*="cursor-pointer"]');
  if (reportCards[0]) await reportCards[0].click();
  await setTimeout(1000);
  await page.screenshot({ path: path.join(SCREENSHOTS_DIR, '05-report-detail.png'), type: 'png' });

  // 7. Go back and open new report
  console.log('7. New report form...');
  const backBtns = await page.$$('button');
  for (const b of backBtns) {
    const svg = await page.evaluate(el => el.querySelector('svg.lucide-arrow-left') ? true : false, b);
    if (svg) { await b.click(); break; }
  }
  await setTimeout(500);
  const fab = await page.$('button[aria-label="Νέα αναφορά"]');
  if (fab) await fab.click();
  await setTimeout(500);
  // Select a category
  const catBtns = await page.$$('button');
  for (const b of catBtns) {
    const text = await page.evaluate(el => el.textContent, b);
    if (text.includes('Φωτισμός')) { await b.click(); break; }
  }
  await setTimeout(500);
  await page.screenshot({ path: path.join(SCREENSHOTS_DIR, '06-new-report.png'), type: 'png' });

  // 8. Accessibility - click tab
  console.log('8. Accessibility...');
  const tabs2 = await page.$$('nav button');
  if (tabs2[2]) await tabs2[2].click();
  await setTimeout(2000);
  await page.screenshot({ path: path.join(SCREENSHOTS_DIR, '07-accessibility.png'), type: 'png' });

  // 9. Profile - click tab
  console.log('9. Profile...');
  const tabs3 = await page.$$('nav button');
  if (tabs3[3]) await tabs3[3].click();
  await setTimeout(1000);
  await page.screenshot({ path: path.join(SCREENSHOTS_DIR, '08-profile.png'), type: 'png' });

  console.log('Done! Screenshots saved to ../screenshots/');
  await browser.close();
}

takeScreenshots().catch(console.error);
