import puppeteer from 'puppeteer';

async function run() {
  const browser = await puppeteer.launch({ headless: true, args: ['--no-sandbox'] });
  const page = await browser.newPage();
  await page.goto('https://subastas.justiciacordoba.gob.ar/Subastas/Vigentes', { waitUntil: 'networkidle2' });
  
  console.log("Initial load done.");
  
  // Check how many cards initially
  let count = await page.evaluate(() => document.querySelectorAll('.col-lg-12 .row, .card').length);
  console.log("Initial count:", count);
  
  // Try scrolling down multiple times to see if it's infinite scroll
  let previousHeight = 0;
  for (let i = 0; i < 10; i++) {
    previousHeight = await page.evaluate('document.body.scrollHeight');
    await page.evaluate('window.scrollTo(0, document.body.scrollHeight)');
    await new Promise(resolve => setTimeout(resolve, 2000)); // wait for network
    
    let newHeight = await page.evaluate('document.body.scrollHeight');
    let newCount = await page.evaluate(() => document.querySelectorAll('.col-lg-12 .row, .card').length);
    console.log(`Scroll ${i+1}: height=${newHeight}, count=${newCount}`);
    
    if (newHeight === previousHeight) {
      // Check for a "Load More" button or pagination
      const hasLoadMore = await page.evaluate(() => {
        const btn = Array.from(document.querySelectorAll('button, a')).find(el => el.textContent.toLowerCase().includes('cargar más') || el.textContent.toLowerCase().includes('ver más') || el.textContent.toLowerCase().includes('siguiente'));
        return !!btn;
      });
      console.log("Has load more button?", hasLoadMore);
      break;
    }
  }
  
  await browser.close();
}

run();
