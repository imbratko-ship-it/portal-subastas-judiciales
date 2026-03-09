import puppeteer from "puppeteer";
import { Subasta } from "../../types.js";
import { addOrUpdateSubastas } from "../store.js";

function parseArgentineDate(dateStr?: string): string | undefined {
  if (!dateStr) return undefined;
  
  // Try to match "10/03/2026, 10:00:00" or "10/03/2026 10:00:00"
  const match = dateStr.match(/(\d{2})\/(\d{2})\/(\d{4})[,\s]+(\d{2}:\d{2}:\d{2})/);
  if (match) {
    const [_, day, month, year, time] = match;
    // Return ISO format. Assuming UTC-3 for Argentina.
    return `${year}-${month}-${day}T${time}-03:00`;
  }
  
  // Try to match just the date "10/03/2026"
  const dateOnlyMatch = dateStr.match(/(\d{2})\/(\d{2})\/(\d{4})/);
  if (dateOnlyMatch) {
    const [_, day, month, year] = dateOnlyMatch;
    return `${year}-${month}-${day}T00:00:00-03:00`;
  }
  
  return undefined;
}

export async function scrapeCordoba(): Promise<number> {
  const url = "https://subastas.justiciacordoba.gob.ar/Subastas/Vigentes";
  
  let browser;
  try {
    browser = await puppeteer.launch({
      headless: true,
      args: ['--no-sandbox', '--disable-setuid-sandbox']
    });
    
    const page = await browser.newPage();
    await page.setUserAgent('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36');
    
    console.log("Navegando a Córdoba Subastas Vigentes...");
    await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 });
    
    console.log("Haciendo scroll para cargar todas las subastas...");
    let previousHeight = 0;
    let noChangeCount = 0;
    let scrollCount = 0;
    const maxScrolls = 50; // Increased to ensure all 90+ load
    
    while (noChangeCount < 3 && scrollCount < maxScrolls) {
      previousHeight = await page.evaluate('document.body.scrollHeight');
      await page.evaluate('window.scrollTo(0, document.body.scrollHeight)');
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      let newHeight = await page.evaluate('document.body.scrollHeight');
      if (newHeight === previousHeight) {
        noChangeCount++;
      } else {
        noChangeCount = 0;
      }
      scrollCount++;
    }
    
    console.log("Scroll finalizado. Extrayendo links e imágenes principales...");
    
    // Extract both link and the main image from the list page as a fallback
    const extractedItems = await page.evaluate(() => {
      const cards = document.querySelectorAll('.card, .product-item');
      const items: { link: string, mainImage: string }[] = [];
      const seenLinks = new Set<string>();
      
      // Fallback: if cards aren't found, just grab all anchors
      if (cards.length === 0) {
        const anchors = document.querySelectorAll('a');
        anchors.forEach(a => {
          if (a.href && a.href.includes('/product/cba/') && !seenLinks.has(a.href)) {
            seenLinks.add(a.href);
            items.push({ link: a.href, mainImage: '' });
          }
        });
        return items;
      }

      cards.forEach(card => {
        const a = card.querySelector('a');
        if (a && a.href && a.href.includes('/product/cba/')) {
          if (!seenLinks.has(a.href)) {
            seenLinks.add(a.href);
            const img = card.querySelector('img');
            items.push({
              link: a.href,
              mainImage: img ? img.src : ''
            });
          }
        }
      });
      return items;
    });
    
    console.log(`Se encontraron ${extractedItems.length} links únicos. Extrayendo detalles en paralelo...`);
    
    const subastasDetalladas: Subasta[] = [];
    
    // Process in chunks of 5 to speed up and avoid timeouts
    const chunkSize = 5;
    for (let i = 0; i < extractedItems.length; i += chunkSize) {
      const chunk = extractedItems.slice(i, i + chunkSize);
      console.log(`Procesando lote ${i / chunkSize + 1} de ${Math.ceil(extractedItems.length / chunkSize)}...`);
      
      const promises = chunk.map(async (item) => {
        let pageDetalle;
        try {
            pageDetalle = await browser.newPage();
            // Use domcontentloaded to avoid timeouts from slow external resources
            await pageDetalle.goto(item.link, { waitUntil: 'domcontentloaded', timeout: 45000 });
            
            const detalles = await pageDetalle.evaluate(() => {
                const text = document.body.innerText;
                const title = document.querySelector('h1')?.textContent?.trim() || 'Bien a subastar';
                const priceMatch = text.match(/\$\s*([\d.,]+)/);
                const base = priceMatch ? parseInt(priceMatch[1].replace(/[.,]/g, '')) : 0;
                
                // Try to get gallery images, filtering out logos/icons
                let images = Array.from(document.querySelectorAll('img'))
                    .map(img => img.src)
                    .filter(src => src && !src.includes('logo') && !src.includes('icon') && !src.includes('spinner') && src.startsWith('http'));
                
                // Remove duplicates
                images = Array.from(new Set(images));
                
                // Look specifically for the "Termina el:" text
                const fechaFinMatch = text.match(/Termina el:\s*(\d{2}\/\d{2}\/\d{4}(?:,\s*\d{2}:\d{2}:\d{2})?)/i) || 
                                      text.match(/Cierre:\s*(\d{2}\/\d{2}\/\d{4}(?:\s*\d{2}:\d{2}:\d{2})?)/i);
                
                // Extract decreto text
                const decretoMatch = text.match(/DECRETO[\s\S]{0,500}/i);
                const decretoText = decretoMatch ? decretoMatch[0].trim() : 'No disponible';
                
                // Extract Expediente and Entidad
                const expMatch = text.match(/Expediente:\s*([^\n]+)/i);
                const expediente = expMatch ? expMatch[1].trim() : undefined;

                const entMatch = text.match(/Entidad:\s*([^\n]+)/i);
                const entidad = entMatch ? entMatch[1].trim() : undefined;

                // Extract Observaciones (the long description)
                let observaciones = undefined;
                
                // Try to find the description in the specific tab or container
                const descElement = document.querySelector('#home') || document.querySelector('.tab-pane.active') || document.querySelector('.description');
                
                if (descElement) {
                    observaciones = descElement.textContent?.trim();
                } else {
                    // Fallback: look for paragraphs after a certain heading
                    const paragraphs = Array.from(document.querySelectorAll('p'))
                        .map(p => p.textContent?.trim() || '')
                        .filter(text => text.length > 50 && !text.includes('Expediente:') && !text.includes('Entidad:'));
                    
                    if (paragraphs.length > 0) {
                        observaciones = paragraphs.join('\n\n');
                    }
                }
                
                return {
                    descripcion: title,
                    baseSubasta: base,
                    imagenes: images,
                    fechaFinRaw: fechaFinMatch ? fechaFinMatch[1] : undefined,
                    decreto: decretoText,
                    expediente,
                    entidad,
                    observaciones
                };
            });
            
            // If detail page didn't find good images, use the fallback from list page
            if (detalles.imagenes.length === 0 && item.mainImage) {
              detalles.imagenes = [item.mainImage];
            }
            
            const fechaFinParsed = parseArgentineDate(detalles.fechaFinRaw);
            
            return {
              id: `cba-${item.link.split('/').pop() || Math.random().toString(36).substring(7)}`,
              provincia: "Córdoba",
              fuente: "Justicia Córdoba - Subastas Electrónicas",
              origen: "Judicial",
              linkOriginal: item.link,
              tipo: 'otros',
              estado: 'en_curso',
              martillero: { nombre: "Martillero Oficial" },
              lugarSubasta: "Portal Electrónico Córdoba",
              moneda: "ARS",
              categoria: "varios",
              localidad: "Córdoba",
              departamento: "Capital",
              createdAt: new Date().toISOString(),
              updatedAt: new Date().toISOString(),
              descripcion: detalles.descripcion,
              baseSubasta: detalles.baseSubasta,
              imagenes: detalles.imagenes,
              fechaFin: fechaFinParsed,
              decreto: detalles.decreto,
              expediente: detalles.expediente,
              entidad: detalles.entidad,
              observaciones: detalles.observaciones
            } as Subasta;
            
        } catch (err) {
            console.error(`Error procesando link ${item.link}:`, err);
            return null;
        } finally {
            if (pageDetalle) {
                await pageDetalle.close().catch(e => console.error("Error closing page:", e));
            }
        }
      });
      
      const results = await Promise.all(promises);
      for (const res of results) {
        if (res) subastasDetalladas.push(res);
      }
    }
    
    console.log(`Se extrajeron ${subastasDetalladas.length} subastas de Córdoba.`);
    
    if (subastasDetalladas.length > 0) {
      addOrUpdateSubastas(subastasDetalladas);
    }
    
    return subastasDetalladas.length;
  } catch (error) {
    console.error("Error scraping Córdoba:", error);
    throw error;
  } finally {
    if (browser) {
      await browser.close();
    }
  }
}
