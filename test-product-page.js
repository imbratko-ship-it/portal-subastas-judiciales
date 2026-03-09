import puppeteer from 'puppeteer';

async function run() {
  const browser = await puppeteer.launch({ headless: true, args: ['--no-sandbox'] });
  const page = await browser.newPage();
  // Get a sample product link
  await page.goto('https://subastas.justiciacordoba.gob.ar/Subastas/Vigentes', { waitUntil: 'networkidle2' });
  const link = await page.evaluate(() => {
    const card = document.querySelector('.card');
    return card ? card.querySelector('a')?.href : null;
  });
  
  console.log("Found link:", link);
  
  if (link) {
    console.log("Visiting:", link);
    await page.goto(link, { waitUntil: 'networkidle2', timeout: 60000 });
    await new Promise(resolve => setTimeout(resolve, 5000));
    const content = await page.content();
    console.log("Content length:", content.length);
    console.log("Content snippet:", content.substring(0, 500));
  }
  
  await browser.close();
}

run();
