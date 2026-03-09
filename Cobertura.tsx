import { useState } from 'react';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { Map, ExternalLink, Scale, FileText, RefreshCw } from 'lucide-react';
import { toast } from 'sonner';

interface Jurisdiccion {
  nombre: string;
  tipo: 'Portal Judicial' | 'Boletín Oficial';
  url: string;
}

const jurisdicciones: Jurisdiccion[] = [
  { nombre: 'CABA (Nacional)', tipo: 'Portal Judicial', url: 'https://subastaselectronicasjudiciales.csjn.gov.ar/' },
  { nombre: 'Buenos Aires', tipo: 'Portal Judicial', url: 'https://subastas.scba.gov.ar/' },
  { nombre: 'Córdoba', tipo: 'Portal Judicial', url: 'https://subastas.justiciacordoba.gob.ar/' },
  { nombre: 'Santa Fe', tipo: 'Boletín Oficial', url: 'https://www.santafe.gob.ar/boletinoficial/' },
  { nombre: 'Mendoza', tipo: 'Portal Judicial', url: 'https://subastas.jus.mendoza.gov.ar/' },
  { nombre: 'Salta', tipo: 'Portal Judicial', url: 'https://subastas.justiciasalta.gob.ar/' },
  { nombre: 'Tucumán', tipo: 'Boletín Oficial', url: 'https://boletinoficial.tucuman.gov.ar/' },
  { nombre: 'Chaco', tipo: 'Boletín Oficial', url: 'https://boletinoficial.chaco.gov.ar/' },
  { nombre: 'Misiones', tipo: 'Boletín Oficial', url: 'https://www.boletindigital.misiones.gov.ar/' },
  { nombre: 'Entre Ríos', tipo: 'Portal Judicial', url: 'https://subastas.jusentrerios.gov.ar/' },
  { nombre: 'San Luis', tipo: 'Portal Judicial', url: 'https://subastas.justiciasanluis.gov.ar/' },
  { nombre: 'Neuquén', tipo: 'Portal Judicial', url: 'https://subastas.jusneuquen.gov.ar/' },
  { nombre: 'Río Negro', tipo: 'Boletín Oficial', url: 'https://boletinoficial.rionegro.gov.ar/' },
  { nombre: 'Tierra del Fuego', tipo: 'Boletín Oficial', url: 'https://boletinoficial.tierradelfuego.gov.ar/' },
  { nombre: 'Corrientes', tipo: 'Boletín Oficial', url: 'https://boletinoficial.corrientes.gob.ar/' },
  { nombre: 'Formosa', tipo: 'Boletín Oficial', url: 'https://www.formosa.gob.ar/boletinoficial' },
  { nombre: 'Jujuy', tipo: 'Boletín Oficial', url: 'http://boletinoficial.jujuy.gob.ar/' },
  { nombre: 'Catamarca', tipo: 'Boletín Oficial', url: 'https://portal.catamarca.gob.ar/boletin-oficial/' },
  { nombre: 'La Rioja', tipo: 'Boletín Oficial', url: 'https://boletinoficial.larioja.gob.ar/' },
  { nombre: 'San Juan', tipo: 'Boletín Oficial', url: 'https://boletinoficial.sanjuan.gob.ar/' },
  { nombre: 'Santiago del Estero', tipo: 'Boletín Oficial', url: 'http://sde.gob.ar/boletinoficial/' },
  { nombre: 'La Pampa', tipo: 'Boletín Oficial', url: 'https://boletinoficial.lapampa.gob.ar/' },
  { nombre: 'Chubut', tipo: 'Boletín Oficial', url: 'https://boletinoficial.chubut.gov.ar/' },
  { nombre: 'Santa Cruz', tipo: 'Boletín Oficial', url: 'https://boletinoficial.santacruz.gob.ar/' }
];

export function Cobertura() {
  const [syncing, setSyncing] = useState(false);

  const handleSyncCordoba = async () => {
    setSyncing(true);
    toast.info("Iniciando extracción de subastas de Córdoba...");
    try {
      const res = await fetch('/api/subastas/sync/cordoba', { method: 'POST' });
      
      const contentType = res.headers.get("content-type");
      if (!contentType || !contentType.includes("application/json")) {
        throw new Error("El servidor no devolvió una respuesta JSON válida (posible timeout).");
      }
      
      const data = await res.json();
      if (res.ok) {
        toast.success(`¡Éxito! Se extrajeron ${data.count} subastas de Córdoba. Revisá el buscador.`);
      } else {
        toast.error(data.error || "Error al sincronizar");
      }
    } catch (error: any) {
      console.error(error);
      toast.error(error.message || "Error de conexión con el servidor backend");
    } finally {
      setSyncing(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="bg-slate-900 text-white py-12">
        <div className="container mx-auto px-4 text-center max-w-3xl">
          <Map className="w-12 h-12 text-blue-400 mx-auto mb-4" />
          <h1 className="text-3xl md:text-4xl font-bold mb-4">Directorio Nacional de Subastas</h1>
          <p className="text-slate-300 text-lg">
            Accedé directamente a los portales oficiales de cada jurisdicción o consultá los boletines oficiales donde se publican los edictos.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {jurisdicciones.map((jur, index) => (
            <Card key={index} className="border-slate-200 hover:shadow-md transition-shadow">
              <CardContent className="p-6 flex flex-col h-full">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="font-bold text-lg text-slate-900">{jur.nombre}</h3>
                  <Badge variant={jur.tipo === 'Portal Judicial' ? 'default' : 'secondary'} className="shrink-0">
                    {jur.tipo === 'Portal Judicial' ? <Scale className="w-3 h-3 mr-1" /> : <FileText className="w-3 h-3 mr-1" />}
                    {jur.tipo}
                  </Badge>
                </div>
                <div className="mt-auto flex flex-col gap-3">
                  <a 
                    href={jur.url} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="flex items-center gap-2 text-blue-600 hover:text-blue-800 font-medium"
                  >
                    Ir al sitio oficial <ExternalLink className="w-4 h-4" />
                  </a>
                  {jur.nombre === 'Córdoba' && (
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="w-full mt-2"
                      onClick={handleSyncCordoba}
                      disabled={syncing}
                    >
                      <RefreshCw className={`w-4 h-4 mr-2 ${syncing ? 'animate-spin' : ''}`} />
                      {syncing ? 'Extrayendo datos...' : 'Probar Scraper Backend'}
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
