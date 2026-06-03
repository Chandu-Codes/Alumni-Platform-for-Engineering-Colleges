const puppeteer = require('puppeteer');
const fs = require('fs');
const path = require('path');

(async () => {
  const outputDir = path.join(__dirname, '..', 'OUTPUT');
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir);
  }

  console.log('Launching browser...');
  const browser = await puppeteer.launch({ headless: "new" });
  const page = await browser.newPage();
  await page.setViewport({ width: 1920, height: 1080 });

  const sleep = (ms) => new Promise(r => setTimeout(r, ms));

  try {
    console.log('Navigating to login page...');
    await page.goto('http://localhost:3000/login', { waitUntil: 'networkidle0' });
    await sleep(1000);
    await page.screenshot({ path: path.join(outputDir, '01_login_page.png') });
    console.log('Captured 01_login_page.png');

    console.log('Logging in as Admin...');
    await page.type('input[type="email"]', 'admin@alumni.edu');
    await page.type('input[type="password"]', 'admin123');
    await page.click('button.btn-primary');
    
    // Wait for dashboard to load
    await page.waitForNavigation({ waitUntil: 'networkidle0' });
    await sleep(2000); // extra wait for animations
    await page.screenshot({ path: path.join(outputDir, '02_dashboard.png') });
    console.log('Captured 02_dashboard.png');

    const pagesToVisit = [
      { url: 'http://localhost:3000/alumni', name: '03_alumni_directory.png' },
      { url: 'http://localhost:3000/events', name: '04_events.png' },
      { url: 'http://localhost:3000/jobs', name: '05_job_board.png' },
      { url: 'http://localhost:3000/news', name: '06_news.png' },
      { url: 'http://localhost:3000/forum', name: '07_forum.png' },
      { url: 'http://localhost:3000/mentorship', name: '08_mentorship.png' },
      { url: 'http://localhost:3000/donate', name: '09_donate.png' },
      { url: 'http://localhost:3000/profile', name: '10_profile.png' },
      { url: 'http://localhost:3000/admin', name: '11_admin_panel.png' }
    ];

    for (const p of pagesToVisit) {
      console.log(`Navigating to ${p.url}...`);
      await page.goto(p.url, { waitUntil: 'networkidle0' });
      await sleep(1500);
      await page.screenshot({ path: path.join(outputDir, p.name) });
      console.log(`Captured ${p.name}`);
    }

    console.log('Logging out...');
    const logoutBtn = await page.evaluateHandle(() => {
      const buttons = Array.from(document.querySelectorAll('button'));
      return buttons.find(el => el.textContent.includes('Logout'));
    });
    
    if (logoutBtn) {
      await logoutBtn.click();
      await page.waitForNavigation({ waitUntil: 'networkidle0' });
      await sleep(1000);
      await page.screenshot({ path: path.join(outputDir, '12_logout_success.png') });
      console.log('Captured 12_logout_success.png');
    } else {
      console.log('Logout button not found!');
    }

  } catch (err) {
    console.error('Error during capture:', err);
  } finally {
    await browser.close();
    console.log('Browser closed. Done!');
  }
})();
