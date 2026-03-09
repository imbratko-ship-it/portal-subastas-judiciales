import puppeteer from 'puppeteer';

async function run() {
  const browser = await puppeteer.launch({ headless: true, args: ['--no-sandbox'] });
  const page = await browser.newPage();
  await page.goto('https://subastas.justiciacordoba.gob.ar/product/cba/26192/casa-y-panaderia-v-maria/', { waitUntil: 'networkidle2', timeout: 60000 });
  await new Promise(resolve => setTimeout(resolve, 5000));
  
  const data = await page.evaluate(() => {
    const text = document.body.innerText;
    const images = Array.from(document.querySelectorAll('img')).map(img => img.src);
    return {
      hasDecreto: text.includes('Decreto'),
      images: images.slice(0, 10),
      textSnippet: text.substring(0, 5000)
    };
  });
  
  console.log("Has Decreto:", data.hasDecreto);
  console.log("Images:", data.images);
  console.log("Text snippet:", data.textSnippet);
  
  await browser.close();
}

run();
