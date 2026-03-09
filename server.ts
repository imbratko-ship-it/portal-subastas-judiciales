import express from "express";
import cors from "cors";
import { createServer as createViteServer } from "vite";
import { subastasRouter } from "./src/server/routes/subastas.js";
import { scrapeCordoba } from "./src/server/scrapers/cordoba.js";
import { scrapeBuenosAires } from "./src/server/scrapers/buenosaires.js";
import { scrapeCABA } from "./src/server/scrapers/caba.js";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(cors());
  app.use(express.json());

  // API routes FIRST
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  app.use("/api/subastas", subastasRouter);

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // In production, serve static files from dist
    app.use(express.static("dist"));
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
    
    // Ejecución automática de los scrapers en segundo plano
    console.log("Iniciando scrapers automáticos en segundo plano...");
    
    // Función para ejecutar todos los scrapers
    const runAllScrapers = async () => {
      try {
        console.log("Ejecutando scraper de Córdoba...");
        const countCba = await scrapeCordoba();
        console.log(`Scraper Córdoba completado: ${countCba} subastas.`);
        
        console.log("Ejecutando scraper de Buenos Aires...");
        const countBa = await scrapeBuenosAires();
        console.log(`Scraper Buenos Aires completado: ${countBa} subastas.`);
        
        console.log("Ejecutando scraper de CABA...");
        const countCaba = await scrapeCABA();
        console.log(`Scraper CABA completado: ${countCaba} subastas.`);
      } catch (error) {
        console.error("Error en la ejecución de scrapers:", error);
      }
    };

    // Ejecutar una vez al iniciar el servidor (sin bloquear el inicio)
    runAllScrapers();
      
    // Programar para que se ejecute cada 12 horas
    const DOCE_HORAS = 12 * 60 * 60 * 1000;
    setInterval(() => {
      console.log("Ejecutando scrapers programados (cada 12h)...");
      runAllScrapers();
    }, DOCE_HORAS);
  });
}

startServer();
