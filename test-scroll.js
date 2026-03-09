import puppeteer from 'puppeteer';

async function run() {
  const browser = await puppeteer.launch({ headless: true, args: ['--no-sandbox'] });
  const page = await browser.newPage();
  await page.goto('https://subastas.justiciacordoba.gob.ar/Subastas/Vigentes', { waitUntil: 'networkidle2' });
  
  console.log("Initial load done. Scrolling...");
  
  let previousHeight = 0;
  let noChangeCount = 0;
  
  while (noChangeCount < 3) {
    previousHeight = await page.evaluate('document.body.scrollHeight');
    await page.evaluate('window.scrollTo(0, document.body.scrollHeight)');
    await new Promise(resolve => setTimeout(resolve, 1500)); // wait for network
    
    let newHeight = await page.evaluate('document.body.scrollHeight');
    if (newHeight === previousHeight) {
      noChangeCount++;
    } else {
      noChangeCount = 0;
    }
  }

  const subastasExtraidas = await page.evaluate(() => {
    const resultados = [];
    const cards = document.querySelectorAll('.col-lg-12 .row, .card');
    
    cards.forEach((card, index) => {
      const linkEl = card.querySelector('a');
      if (!linkEl || !linkEl.href.includes('/product/cba/')) return;
      resultados.push(linkEl.href);
    });
    
    return Array.from(new Set(resultados));
  });
  
  console.log("Total unique subastas:", subastasExtraidas.length);
  await browser.close();
}

run();
