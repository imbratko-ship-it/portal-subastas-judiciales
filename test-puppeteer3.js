import puppeteer from 'puppeteer';

async function run() {
  const browser = await puppeteer.launch({ headless: true, args: ['--no-sandbox'] });
  const page = await browser.newPage();
  await page.goto('https://subastas.justiciacordoba.gob.ar/Subastas/Vigentes', { waitUntil: 'networkidle2' });
  
  const subastasExtraidas = await page.evaluate(() => {
    const resultados = [];
    const cards = document.querySelectorAll('.card');
    
    cards.forEach((card, index) => {
      const linkEl = card.querySelector('a');
      if (!linkEl) return;
      
      const link = linkEl.href;
      resultados.push({ link });
    });
    return resultados;
  });
  
  console.log(subastasExtraidas);
  await browser.close();
}

run();
