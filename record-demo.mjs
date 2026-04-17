import puppeteer from 'puppeteer';
import { PuppeteerScreenRecorder } from 'puppeteer-screen-recorder';
import { setTimeout } from 'timers/promises';
import path from 'path';

const OUTPUT = path.join(process.cwd(), '..', 'screenshots', 'demo.mp4');
const URL = 'http://localhost:3000';

// Helper: click button containing text
async function clickButtonWithText(page, text) {
  const btns = await page.$$('button');
  for (const b of btns) {
    const t = await page.evaluate(el => el.textContent, b);
    if (t.includes(text)) { await b.click(); return true; }
  }
  return false;
}

// Helper: click button with arrow-left svg
async function clickBack(page) {
  const btns = await page.$$('button');
  for (const b of btns) {
    const has = await page.evaluate(el => !!el.querySelector('svg.lucide-arrow-left'), b);
    if (has) { await b.click(); return; }
  }
}

async function record() {
  const browser = await puppeteer.launch({ headless: true, args: ['--no-sandbox'] });
  const page = await browser.newPage();
  await page.setViewport({ width: 430, height: 932, deviceScaleFactor: 2 });

  const recorder = new PuppeteerScreenRecorder(page, {
    fps: 30,
    followNewTab: false,
    videoFrame: { width: 860, height: 1864 },
  });

  // Navigate and wait for splash to finish
  await page.goto(URL, { waitUntil: 'networkidle0' });
  await setTimeout(1000);

  // ========== START RECORDING ==========
  console.log('Recording started...');
  await recorder.start(OUTPUT);

  // --- LOGIN ---
  console.log('  -> Login screen');
  await setTimeout(2000);
  await page.click('button');
  await setTimeout(3000);

  // --- PARKING MAP ---
  console.log('  -> Parking map');
  await setTimeout(1500);

  // Click a green marker to open popup
  console.log('  -> Click marker');
  await page.evaluate(() => {
    const paths = document.querySelectorAll('path.leaflet-interactive');
    for (const p of paths) {
      if (p.getAttribute('fill') === '#22c55e') {
        const rect = p.getBoundingClientRect();
        p.dispatchEvent(new MouseEvent('click', {
          bubbles: true, clientX: rect.left + rect.width / 2,
          clientY: rect.top + rect.height / 2, view: window
        }));
        break;
      }
    }
  });
  await setTimeout(1500);

  // Book the spot — marker turns yellow, timer starts
  console.log('  -> Book spot (countdown starts)');
  const bookBtn = await page.$('#book-A-01');
  if (bookBtn) {
    await bookBtn.click();
    // Show the countdown banner ticking for ~5 seconds
    await setTimeout(5000);
  }

  // Click arrival simulation — marker turns red, toast appears
  console.log('  -> Arrival simulation');
  await clickButtonWithText(page, 'Προσομοίωση');
  await setTimeout(2500);

  // --- REPORTS LIST ---
  console.log('  -> Reports tab');
  const nav1 = await page.$$('nav button');
  if (nav1[1]) await nav1[1].click();
  await setTimeout(1500);

  // View a report detail
  console.log('  -> Report detail');
  const cards = await page.$$('[class*="cursor-pointer"]');
  if (cards[1]) await cards[1].click();
  await setTimeout(2500);

  // Go back to list
  await clickBack(page);
  await setTimeout(800);

  // --- NEW REPORT FLOW ---
  console.log('  -> New report form');
  const fab = await page.$('button[aria-label="Νέα αναφορά"]');
  if (fab) await fab.click();
  await setTimeout(1000);

  // Step 1: Select category "Καθαριότητα"
  console.log('    Step 1: Category');
  await clickButtonWithText(page, 'Καθαριότητα');
  await setTimeout(800);
  // Click "Επόμενο"
  await clickButtonWithText(page, 'Επόμενο');
  await setTimeout(800);

  // Step 2: Photo — skip, click "Επόμενο"
  console.log('    Step 2: Photo (skip)');
  await clickButtonWithText(page, 'Επόμενο');
  await setTimeout(800);

  // Step 3: Description — type text
  console.log('    Step 3: Description');
  const textarea = await page.$('textarea');
  if (textarea) {
    await textarea.click();
    await page.keyboard.type('Υπάρχουν σκουπίδια δίπλα στον κάδο στην πλατεία.', { delay: 30 });
  }
  await setTimeout(1000);
  await clickButtonWithText(page, 'Επόμενο');
  await setTimeout(800);

  // Step 4: Location — click "Χρήση τρέχουσας τοποθεσίας"
  console.log('    Step 4: Location');
  await clickButtonWithText(page, 'Χρήση τρέχουσας τοποθεσίας');
  await setTimeout(1000);
  await clickButtonWithText(page, 'Επόμενο');
  await setTimeout(800);

  // Step 5: Review & Submit
  console.log('    Step 5: Submit');
  await setTimeout(1000);
  await clickButtonWithText(page, 'Υποβολή Αναφοράς');
  await setTimeout(2500); // Show loading + success toast + new entry in list

  // --- ACCESSIBILITY ---
  console.log('  -> Accessibility tab');
  const nav2 = await page.$$('nav button');
  if (nav2[2]) await nav2[2].click();
  await setTimeout(2500);

  // --- PROFILE ---
  console.log('  -> Profile tab');
  const nav3 = await page.$$('nav button');
  if (nav3[3]) await nav3[3].click();
  await setTimeout(2000);

  // Dark mode toggle
  console.log('  -> Dark mode');
  const darkBtn = await page.$('button[aria-label="Εναλλαγή θέματος"]');
  if (darkBtn) await darkBtn.click();
  await setTimeout(2000);

  // ========== STOP RECORDING ==========
  await recorder.stop();
  console.log(`Done! Video saved to: ${OUTPUT}`);
  await browser.close();
}

record().catch(console.error);
