import puppeteer from 'puppeteer';

async function run() {
  const browser = await puppeteer.launch({ headless: true, args: ['--no-sandbox'] });
  const page = await browser.newPage();
  await page.goto('https://subastas.justiciacordoba.gob.ar/Subastas/Vigentes', { waitUntil: 'networkidle2' });
  
  const subastasExtraidas = await page.evaluate(() => {
      const resultados = [];
      
      const cards = document.querySelectorAll('.col-lg-12 .row, .card');
      
      cards.forEach((card, index) => {
        const linkEl = card.querySelector('a');
        if (!linkEl || !linkEl.href.includes('/product/cba/')) return;
        
        const link = linkEl.href;
        
        // Extract ID from URL
        const idMatch = link.match(/\/product\/cba\/(\d+)\//);
        const id = idMatch ? `CBA-${idMatch[1]}` : `CBA-SCRAPED-${Date.now()}-${index}`;
        
        const titleEl = card.querySelector('.card-title');
        const title = titleEl ? titleEl.textContent?.trim() : "Subasta Córdoba";
        
        const imgEl = card.querySelector('img.card-img-top');
        const imgUrl = imgEl ? imgEl.src : undefined;
        
        // Find price
        const text = card.textContent || '';
        const priceMatch = text.match(/\$\s*([\d.,]+)/);
        let base = 0;
        if (priceMatch) {
          base = parseInt(priceMatch[1].replace(/[.,]/g, ''));
        }
        
        const catEl = card.querySelector('span[id^="cat_"]');
        const categoriaTexto = catEl ? catEl.textContent?.toLowerCase() : '';
        const tipo = categoriaTexto?.includes('auto') || categoriaTexto?.includes('vehiculo') ? 'vehiculo' : 
                     categoriaTexto?.includes('inmueble') ? 'inmueble' : 'mueble';
                     
        resultados.push({
          id: id,
          provincia: "Córdoba",
          fuente: "Justicia Córdoba - Subastas Electrónicas",
          origen: "Judicial",
          linkOriginal: link,
          tipo: tipo,
          estado: "en_curso",
          juzgado: "Juzgado de Córdoba",
          expediente: "Ver en portal oficial",
          martillero: {
            nombre: "Martillero Oficial",
          },
          lugarSubasta: "Portal Electrónico Córdoba",
          baseSubasta: base > 0 ? base : undefined,
          moneda: "ARS",
          descripcion: title || "Bien a subastar",
          categoria: categoriaTexto || "varios",
          localidad: "Córdoba",
          departamento: "Capital",
          imagenes: imgUrl ? [imgUrl] : [],
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        });
      });
      
      // Deduplicate by ID
      const unique = new Map();
      for (const item of resultados) {
        unique.set(item.id, item);
      }
      return Array.from(unique.values());
  });
  
  console.log(subastasExtraidas);
  await browser.close();
}

run();
