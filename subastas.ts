import { Router } from "express";
import { getSubastas } from "../store.js";
import { scrapeCordoba } from "../scrapers/cordoba.js";
import { scrapeBuenosAires } from "../scrapers/buenosaires.js";
import { scrapeCABA } from "../scrapers/caba.js";

export const subastasRouter = Router();

// GET /api/subastas
subastasRouter.get("/", (req, res) => {
  const subastas = getSubastas();
  res.json(subastas);
});

// POST /api/subastas/sync/cordoba
subastasRouter.post("/sync/cordoba", async (req, res) => {
  try {
    const count = await scrapeCordoba();
    res.json({ success: true, message: `Sincronizadas ${count} subastas de Córdoba`, count });
  } catch (error) {
    console.error("Error syncing Cordoba:", error);
    res.status(500).json({ success: false, error: "Error al sincronizar Córdoba" });
  }
});

// POST /api/subastas/sync/buenosaires
subastasRouter.post("/sync/buenosaires", async (req, res) => {
  try {
    const count = await scrapeBuenosAires();
    res.json({ success: true, message: `Sincronizadas ${count} subastas de Buenos Aires`, count });
  } catch (error) {
    console.error("Error syncing Buenos Aires:", error);
    res.status(500).json({ success: false, error: "Error al sincronizar Buenos Aires" });
  }
});

// POST /api/subastas/sync/caba
subastasRouter.post("/sync/caba", async (req, res) => {
  try {
    const count = await scrapeCABA();
    res.json({ success: true, message: `Sincronizadas ${count} subastas de CABA`, count });
  } catch (error) {
    console.error("Error syncing CABA:", error);
    res.status(500).json({ success: false, error: "Error al sincronizar CABA" });
  }
});
