import { useState, useMemo } from 'react';
import { useSubastas } from '../store/useSubastas';
import { SubastaCard } from '../components/SubastaCard';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Search, Filter, X } from 'lucide-react';

export function SubastasList() {
  const { subastas, cargando } = useSubastas();
  
  // Filters state
  const [provincia, setProvincia] = useState<string>('');
  const [categoria, setCategoria] = useState<string>('');
  const [estado, setEstado] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Derived filter options
  const provincias = useMemo(() => Array.from(new Set(subastas.map(s => s.provincia))).sort(), [subastas]);
  const categorias = useMemo(() => Array.from(new Set(subastas.map(s => s.tipo))).sort(), [subastas]);

  const filteredSubastas = useMemo(() => {
    return subastas.filter(s => {
      if (provincia && s.provincia !== provincia) return false;
      if (categoria && s.tipo !== categoria) return false;
      if (estado && s.estado !== estado) return false;
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        const searchableText = `${s.descripcion} ${s.localidad} ${s.expediente} ${s.juzgado} ${s.vehiculo?.marca || ''} ${s.vehiculo?.modelo || ''}`.toLowerCase();
        if (!searchableText.includes(query)) return false;
      }
      return true;
    }).sort((a, b) => new Date(a.fechaInicio || a.fechaSubasta || '').getTime() - new Date(b.fechaInicio || b.fechaSubasta || '').getTime());
  }, [subastas, provincia, categoria, estado, searchQuery]);

  const clearFilters = () => {
    setProvincia('');
    setCategoria('');
    setEstado('');
    setSearchQuery('');
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="bg-slate-900 text-white py-8">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl font-bold mb-2">Buscador de Subastas</h1>
          <p className="text-slate-400">Encontrá oportunidades en todo el país</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Sidebar Filters */}
          <div className="w-full lg:w-64 shrink-0 space-y-6">
            <Card className="border-slate-200 shadow-sm sticky top-24">
              <CardHeader className="pb-4 border-b border-slate-100 bg-slate-50/50">
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Filter className="w-5 h-5" />
                  Filtros
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6 pt-6">
                
                {/* Search */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700">Buscar</label>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input 
                      type="text"
                      placeholder="Expediente, descripción..."
                      className="w-full pl-9 pr-3 py-2 text-sm border border-slate-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                  </div>
                </div>

                {/* Provincia */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700">Jurisdicción / Provincia</label>
                  <select 
                    className="w-full p-2 text-sm border border-slate-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                    value={provincia}
                    onChange={(e) => setProvincia(e.target.value)}
                  >
                    <option value="">Todas las jurisdicciones</option>
                    {provincias.map(p => (
                      <option key={p} value={p}>{p}</option>
                    ))}
                  </select>
                </div>

                {/* Categoria */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700">Categoría</label>
                  <select 
                    className="w-full p-2 text-sm border border-slate-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                    value={categoria}
                    onChange={(e) => setCategoria(e.target.value)}
                  >
                    <option value="">Todas las categorías</option>
                    {categorias.map(c => (
                      <option key={c} value={c}>{c.charAt(0).toUpperCase() + c.slice(1)}</option>
                    ))}
                  </select>
                </div>

                {/* Estado */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700">Estado</label>
                  <select 
                    className="w-full p-2 text-sm border border-slate-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                    value={estado}
                    onChange={(e) => setEstado(e.target.value)}
                  >
                    <option value="">Todos los estados</option>
                    <option value="en_curso">En Curso</option>
                    <option value="proxima">Próximas</option>
                    <option value="finalizada">Finalizadas</option>
                    <option value="suspendida">Suspendidas</option>
                  </select>
                </div>

                {(provincia || categoria || estado || searchQuery) && (
                  <Button 
                    variant="ghost" 
                    className="w-full text-slate-500 hover:text-slate-900"
                    onClick={clearFilters}
                  >
                    <X className="w-4 h-4 mr-2" />
                    Limpiar filtros
                  </Button>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            <div className="mb-4 flex items-center justify-between">
              <p className="text-slate-600 font-medium">
                {filteredSubastas.length} {filteredSubastas.length === 1 ? 'resultado' : 'resultados'}
              </p>
            </div>

            {cargando ? (
              <div className="flex justify-center py-20">
                <div className="animate-spin w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full" />
              </div>
            ) : filteredSubastas.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredSubastas.map(subasta => (
                  <SubastaCard key={subasta.id} subasta={subasta} />
                ))}
              </div>
            ) : (
              <Card className="border-dashed border-2 border-slate-300 bg-transparent">
                <CardContent className="flex flex-col items-center justify-center py-20 text-center">
                  <Search className="w-12 h-12 text-slate-300 mb-4" />
                  <h3 className="text-lg font-semibold text-slate-900 mb-1">No se encontraron resultados</h3>
                  <p className="text-slate-500">
                    Probá ajustando los filtros o realizando una nueva búsqueda.
                  </p>
                  <Button variant="outline" className="mt-6" onClick={clearFilters}>
                    Limpiar filtros
                  </Button>
                </CardContent>
              </Card>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}
