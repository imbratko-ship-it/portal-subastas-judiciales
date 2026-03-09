import puppeteer from 'puppeteer';

async function run() {
  const browser = await puppeteer.launch({ headless: true, args: ['--no-sandbox'] });
  const page = await browser.newPage();
  await page.goto('https://subastas.justiciacordoba.gob.ar/Subastas/Vigentes', { waitUntil: 'networkidle2' });
  
  const cards = await page.evaluate(() => {
    return Array.from(document.querySelectorAll('.card')).map(card => {
      return {
        text: card.innerText,
        html: card.innerHTML
      };
    }).slice(0, 2);
  });
  
  console.log(JSON.stringify(cards, null, 2));
  
  await browser.close();
}

run();
