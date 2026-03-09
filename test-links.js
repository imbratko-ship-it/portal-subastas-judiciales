import puppeteer from 'puppeteer';

async function run() {
  const browser = await puppeteer.launch({ headless: true, args: ['--no-sandbox'] });
  const page = await browser.newPage();
  await page.goto('https://subastas.justiciacordoba.gob.ar/Subastas/Vigentes', { waitUntil: 'networkidle2' });
  
  const links = await page.evaluate(() => {
    const cards = document.querySelectorAll('.col-lg-12 .row, .card');
    const results = [];
    cards.forEach(card => {
      const a = card.querySelector('a');
      if (a) results.push(a.href);
    });
    return results;
  });
  
  console.log("Found links:", links.length);
  console.log("First link:", links[0]);
  
  await browser.close();
}

run();
