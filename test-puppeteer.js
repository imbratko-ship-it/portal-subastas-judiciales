import puppeteer from 'puppeteer';

async function run() {
  const browser = await puppeteer.launch({ headless: true, args: ['--no-sandbox'] });
  const page = await browser.newPage();
  await page.goto('https://subastas.justiciacordoba.gob.ar/Subastas/Vigentes', { waitUntil: 'networkidle2' });
  
  const html = await page.evaluate(() => {
    // Let's get the class names of the main container or cards
    const elements = document.querySelectorAll('div');
    const classes = new Set();
    elements.forEach(el => {
      if (el.className && typeof el.className === 'string') {
        el.className.split(' ').forEach(c => classes.add(c));
      }
    });
    return Array.from(classes).join(', ');
  });
  
  console.log("Classes:", html);
  
  // Let's also get the text of the first few links or items
  const items = await page.evaluate(() => {
    return Array.from(document.querySelectorAll('a')).map(a => ({ text: a.innerText, href: a.href })).slice(0, 20);
  });
  
  console.log("Links:", items);
  
  await browser.close();
}

run();
