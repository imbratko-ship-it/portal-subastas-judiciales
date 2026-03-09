import { useState } from 'react';
import { useSubastas } from '../store/useSubastas';
import { SubastaCard } from '../components/SubastaCard';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Gavel, Search, Map, Landmark, Clock, ArrowRight, FileText } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Home() {
  const { subastas, cargando } = useSubastas();

  const subastasDestacadas = [...subastas]
    .filter(s => s.estado === 'en_curso' || s.estado === 'proxima')
    .sort((a, b) => new Date(a.fechaInicio || a.fechaSubasta || '').getTime() - new Date(b.fechaInicio || b.fechaSubasta || '').getTime())
    .slice(0, 3);

  const stats = {
    total: subastas.length,
    enCurso: subastas.filter(s => s.estado === 'en_curso').length,
    proximas: subastas.filter(s => s.estado === 'proxima').length,
    provincias: new Set(subastas.map(s => s.provincia)).size
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero Section */}
      <section className="bg-slate-900 text-white pt-20 pb-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80')] opacity-10 bg-cover bg-center mix-blend-overlay" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center justify-center p-3 bg-blue-500/20 rounded-full mb-6">
              <Gavel className="w-8 h-8 text-blue-400" />
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">
              Portal Nacional de <span className="text-blue-400">Subastas Judiciales</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-300 mb-10 leading-relaxed">
              Accedé a todas las subastas electrónicas y presenciales del país en un solo lugar. Inmuebles, vehículos y bienes muebles de diferentes jurisdicciones.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/subastas">
                <Button size="lg" className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-lg h-14 px-8">
                  <Search className="w-5 h-5 mr-2" />
                  Buscar Subastas
                </Button>
              </Link>
              <Link to="/calendario">
                <Button size="lg" variant="outline" className="w-full sm:w-auto text-lg h-14 px-8 bg-transparent border-slate-600 text-white hover:bg-slate-800 hover:text-white">
                  <Clock className="w-5 h-5 mr-2" />
                  Ver Calendario
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 border-b border-slate-200 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="text-4xl font-bold text-slate-900 mb-1">{stats.total}</div>
              <div className="text-sm text-slate-500 font-medium uppercase tracking-wider">Publicadas</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-green-600 mb-1">{stats.enCurso}</div>
              <div className="text-sm text-slate-500 font-medium uppercase tracking-wider">En Curso</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600 mb-1">{stats.proximas}</div>
              <div className="text-sm text-slate-500 font-medium uppercase tracking-wider">Próximas</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-slate-900 mb-1">{stats.provincias}</div>
              <div className="text-sm text-slate-500 font-medium uppercase tracking-wider">Jurisdicciones</div>
            </div>
          </div>
        </div>
      </section>

      {/* Destacadas */}
      <main className="container mx-auto px-4 py-16">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Subastas Destacadas</h2>
            <p className="text-slate-500 mt-1">Las oportunidades más relevantes del momento</p>
          </div>
          <Link to="/subastas" className="hidden sm:flex items-center text-blue-600 font-medium hover:text-blue-800 transition-colors">
            Ver todas <ArrowRight className="w-4 h-4 ml-1" />
          </Link>
        </div>

        {cargando ? (
          <div className="flex justify-center py-12">
            <div className="animate-spin w-8 h-8 border-3 border-blue-600 border-t-transparent rounded-full" />
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-6">
            {subastasDestacadas.map(subasta => (
              <SubastaCard key={subasta.id} subasta={subasta} />
            ))}
          </div>
        )}

        <div className="mt-8 sm:hidden">
          <Link to="/subastas">
            <Button variant="outline" className="w-full">
              Ver todas las subastas
            </Button>
          </Link>
        </div>

        {/* Fuentes Section */}
        <div className="mt-24">
          <h3 className="text-xl font-bold text-slate-900 mb-6 text-center">Fuentes Integradas</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <Card className="bg-white border-slate-200">
              <CardContent className="p-6 flex flex-col items-center text-center">
                <Landmark className="w-10 h-10 text-slate-400 mb-4" />
                <h4 className="font-bold text-slate-900 mb-2">CSJN</h4>
                <p className="text-sm text-slate-500">Subastas Electrónicas de la Corte Suprema de Justicia de la Nación.</p>
              </CardContent>
            </Card>
            <Card className="bg-white border-slate-200">
              <CardContent className="p-6 flex flex-col items-center text-center">
                <Map className="w-10 h-10 text-slate-400 mb-4" />
                <h4 className="font-bold text-slate-900 mb-2">Portales Provinciales</h4>
                <p className="text-sm text-slate-500">Integración con SCBA (Buenos Aires), Justicia Córdoba, Mendoza y más.</p>
              </CardContent>
            </Card>
            <Card className="bg-white border-slate-200">
              <CardContent className="p-6 flex flex-col items-center text-center">
                <FileText className="w-10 h-10 text-slate-400 mb-4" />
                <h4 className="font-bold text-slate-900 mb-2">Boletines Oficiales</h4>
                <p className="text-sm text-slate-500">Extracción automatizada de edictos en provincias sin portal electrónico (ej. Misiones).</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      <footer className="bg-slate-900 text-slate-400 py-12 mt-12 border-t border-slate-800">
        <div className="container mx-auto px-4 text-center">
          <Gavel className="w-6 h-6 mx-auto mb-4 opacity-50" />
          <p className="mb-2">Portal Nacional de Subastas Judiciales</p>
          <p className="text-sm opacity-60">
            Los datos mostrados son extraídos de fuentes públicas oficiales. Esta plataforma no tiene vinculación oficial con el Poder Judicial.
          </p>
        </div>
      </footer>
    </div>
  );
}
