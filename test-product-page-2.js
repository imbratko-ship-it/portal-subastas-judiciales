import puppeteer from 'puppeteer';

async function run() {
  const browser = await puppeteer.launch({ headless: true, args: ['--no-sandbox'] });
  const page = await browser.newPage();
  await page.goto('https://subastas.justiciacordoba.gob.ar/product/cba/26192/casa-y-panaderia-v-maria/', { waitUntil: 'networkidle2', timeout: 60000 });
  await new Promise(resolve => setTimeout(resolve, 5000));
  const content = await page.content();
  console.log("Content length:", content.length);
  console.log("Content snippet:", content.substring(0, 2000));
  await browser.close();
}

run();
