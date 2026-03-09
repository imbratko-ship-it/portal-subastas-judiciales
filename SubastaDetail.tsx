import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useSubasta } from '../store/useSubastas';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Separator } from '../components/ui/separator';
import { 
  ArrowLeft, Calendar, MapPin, Scale, Building, User, 
  Car, Home, FileText, TriangleAlert, ExternalLink, Search, Tag, Clock, Landmark, Building2, ShieldCheck, ChevronRight, ChevronLeft, History
} from 'lucide-react';

export function SubastaDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { subasta, cargando, error } = useSubasta(id);
  
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [timeLeft, setTimeLeft] = useState<{ days: number, hours: number, minutes: number, seconds: number } | null>(null);

  useEffect(() => {
    if (!subasta || !subasta.fechaFin) return;

    const calculateTimeLeft = () => {
      const difference = new Date(subasta.fechaFin!).getTime() - new Date().getTime();
      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60)
        });
      } else {
        setTimeLeft(null);
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);
    return () => clearInterval(timer);
  }, [subasta]);

  const formatCurrency = (amount?: number, currency?: string) => {
    if (!amount) return 'Sin base';
    return new Intl.NumberFormat('es-AR', {
      style: 'currency',
      currency: currency || 'ARS',
      maximumFractionDigits: 0
    }).format(amount);
  };

  const formatDate = (dateString?: string) => {
    if (!dateString) return 'A definir';
    return new Date(dateString).toLocaleDateString('es-AR', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const nextImage = () => {
    if (subasta?.imagenes) {
      setCurrentImageIndex((prev) => (prev + 1) % subasta.imagenes!.length);
    }
  };

  const prevImage = () => {
    if (subasta?.imagenes) {
      setCurrentImageIndex((prev) => (prev - 1 + subasta.imagenes!.length) % subasta.imagenes!.length);
    }
  };

  if (cargando) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full mx-auto mb-4"></div>
          <p className="text-slate-500 font-medium">Cargando detalles...</p>
        </div>
      </div>
    );
  }

  if (error || !subasta) {
    return (
      <div className="min-h-screen bg-slate-50">
        <div className="container mx-auto px-4 py-16">
          <Card className="border-red-200 bg-red-50 max-w-lg mx-auto">
            <CardContent className="flex flex-col items-center justify-center py-16 text-center">
              <TriangleAlert className="w-12 h-12 text-red-500 mb-4" />
              <h3 className="text-lg font-semibold text-red-700 mb-2">
                {error || 'Subasta no encontrada'}
              </h3>
              <Button onClick={() => navigate('/subastas')} variant="outline" className="mt-6">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Volver al buscador
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  const isInmueble = subasta.tipo === 'inmueble';
  const hasImages = subasta.imagenes && subasta.imagenes.length > 0;

  return (
    <div className="min-h-screen bg-slate-50 pb-12">
      {/* Header Banner */}
      <div className="bg-slate-900 text-white pt-6 pb-6">
        <div className="container mx-auto px-4">
          <Button variant="ghost" size="sm" onClick={() => navigate(-1)} className="text-slate-300 hover:text-white hover:bg-slate-800 mb-4 -ml-3">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Volver a resultados
          </Button>

          <div className="flex flex-wrap items-center gap-2 mb-4">
            {subasta.estado === 'en_curso' && <Badge className="bg-green-600 text-white"><Clock className="w-3 h-3 mr-1" /> En Curso</Badge>}
            {subasta.estado === 'proxima' && <Badge className="bg-blue-600 text-white"><Calendar className="w-3 h-3 mr-1" /> Próxima</Badge>}
            
            <Badge className={`w-fit ${subasta.origen === 'Judicial' ? 'bg-slate-700' : 'bg-purple-700'} text-white border-none`}>
              {subasta.origen === 'Judicial' ? <Scale className="w-3 h-3 mr-1" /> : <Building2 className="w-3 h-3 mr-1" />}
              {subasta.origen}
            </Badge>
            
            <Badge variant="outline" className="bg-slate-800 text-slate-300 border-slate-700">
              <Landmark className="w-3 h-3 mr-1" /> {subasta.provincia}
            </Badge>
          </div>
          
          <h1 className="text-3xl md:text-4xl font-bold leading-tight mb-2">
            {isInmueble ? (
              <>Inmueble en {subasta.localidad}</>
            ) : subasta.vehiculo ? (
              <>{subasta.vehiculo.marca} {subasta.vehiculo.modelo} ({subasta.vehiculo.anio})</>
            ) : (
              <>{subasta.descripcion}</>
            )}
          </h1>
          <p className="text-slate-400 flex items-center gap-2">
            <MapPin className="w-4 h-4" /> {subasta.localidad}, {subasta.departamento}
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 mt-8">
        <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          
          {/* Left Column (Images & Details) */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* Image Gallery */}
            <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
              {hasImages ? (
                <div className="relative aspect-video bg-slate-100 group">
                  <img 
                    src={subasta.imagenes![currentImageIndex]} 
                    alt="Imagen de la subasta" 
                    className="w-full h-full object-contain"
                    referrerPolicy="no-referrer"
                  />
                  {subasta.imagenes!.length > 1 && (
                    <>
                      <button onClick={prevImage} className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                        <ChevronLeft className="w-6 h-6" />
                      </button>
                      <button onClick={nextImage} className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                        <ChevronRight className="w-6 h-6" />
                      </button>
                      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                        {subasta.imagenes!.map((_, idx) => (
                          <div key={idx} className={`w-2 h-2 rounded-full ${idx === currentImageIndex ? 'bg-white' : 'bg-white/50'}`} />
                        ))}
                      </div>
                    </>
                  )}
                </div>
              ) : (
                <div className="aspect-video bg-slate-100 flex items-center justify-center">
                  <FileText className="w-16 h-16 text-slate-300" />
                </div>
              )}
            </div>

            {/* Description & Conditions */}
            <Card className="border-slate-200 shadow-sm">
              <CardHeader className="pb-4 border-b border-slate-100 bg-slate-50/50">
                <CardTitle className="flex items-center gap-2 text-lg">
                  <FileText className="w-5 h-5 text-blue-600" />
                  Descripción y Condiciones
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-6 space-y-6">
                <div>
                  <h4 className="font-medium text-slate-900 mb-2">Detalle del Bien</h4>
                  <p className="text-slate-600 text-sm leading-relaxed whitespace-pre-wrap">
                    {subasta.descripcion}
                    {subasta.observaciones && `\n\n${subasta.observaciones}`}
                  </p>
                </div>

                {subasta.deudasImpuestos && (
                  <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                    <div className="flex items-start gap-3">
                      <TriangleAlert className="w-5 h-5 text-amber-600 mt-0.5 shrink-0" />
                      <div>
                        <h4 className="font-medium text-amber-900 mb-1">Deudas e Impuestos</h4>
                        <p className="text-amber-800 text-sm leading-relaxed">
                          {subasta.deudasImpuestos}
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Vehiculo Details */}
            {!isInmueble && subasta.vehiculo && (
              <Card className="border-slate-200 shadow-sm">
                <CardHeader className="pb-4 border-b border-slate-100 bg-slate-50/50">
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <Car className="w-5 h-5 text-blue-600" />
                    Ficha Técnica del Vehículo
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-6">
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
                    <div className="space-y-1">
                      <div className="text-sm text-slate-500 font-medium">Marca</div>
                      <div className="font-medium text-slate-900">{subasta.vehiculo.marca}</div>
                    </div>
                    <div className="space-y-1">
                      <div className="text-sm text-slate-500 font-medium">Modelo</div>
                      <div className="font-medium text-slate-900">{subasta.vehiculo.modelo}</div>
                    </div>
                    <div className="space-y-1">
                      <div className="text-sm text-slate-500 font-medium">Año</div>
                      <div className="font-medium text-slate-900">{subasta.vehiculo.anio}</div>
                    </div>
                    {subasta.vehiculo.patente && (
                      <div className="space-y-1">
                        <div className="text-sm text-slate-500 font-medium">Dominio</div>
                        <div className="font-medium text-slate-900 uppercase">{subasta.vehiculo.patente}</div>
                      </div>
                    )}
                    {subasta.vehiculo.color && (
                      <div className="space-y-1">
                        <div className="text-sm text-slate-500 font-medium">Color</div>
                        <div className="font-medium text-slate-900">{subasta.vehiculo.color}</div>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Expediente */}
            <Card className="border-slate-200 shadow-sm">
              <CardHeader className="pb-4 border-b border-slate-100 bg-slate-50/50">
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Scale className="w-5 h-5 text-blue-600" />
                  Datos del Expediente
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-6 space-y-6">
                <div className="grid sm:grid-cols-2 gap-6">
                  {subasta.juzgado && (
                    <div className="space-y-1">
                      <div className="text-sm text-slate-500 font-medium">Juzgado</div>
                      <div className="font-medium text-slate-900">{subasta.juzgado}</div>
                    </div>
                  )}
                  {subasta.entidad && (
                    <div className="space-y-1">
                      <div className="text-sm text-slate-500 font-medium">Entidad Organizadora</div>
                      <div className="font-medium text-slate-900">{subasta.entidad}</div>
                    </div>
                  )}
                  {subasta.expediente && (
                    <div className="space-y-1">
                      <div className="text-sm text-slate-500 font-medium">N° Expediente / Resolución</div>
                      <div className="font-medium text-slate-900">{subasta.expediente}</div>
                    </div>
                  )}
                  {subasta.acreedor && (
                    <div className="space-y-1">
                      <div className="text-sm text-slate-500 font-medium">Acreedor / Actor</div>
                      <div className="font-medium text-slate-900">{subasta.acreedor}</div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

          </div>

          {/* Right Column (Bidding Panel - Sticky) */}
          <div className="space-y-6">
            <div className="sticky top-24 space-y-6">
              
              {/* Bidding Card */}
              <Card className="border-blue-200 shadow-lg overflow-hidden">
                <div className="bg-blue-600 text-white p-4 text-center">
                  {subasta.estado === 'en_curso' && timeLeft ? (
                    <div>
                      <div className="text-sm font-medium text-blue-100 mb-1 uppercase tracking-wider">Tiempo Restante</div>
                      <div className="flex justify-center gap-3 text-2xl font-bold">
                        <div className="flex flex-col items-center"><span className="leading-none">{timeLeft.days}</span><span className="text-[10px] font-normal uppercase">Días</span></div>
                        <span>:</span>
                        <div className="flex flex-col items-center"><span className="leading-none">{timeLeft.hours.toString().padStart(2, '0')}</span><span className="text-[10px] font-normal uppercase">Hrs</span></div>
                        <span>:</span>
                        <div className="flex flex-col items-center"><span className="leading-none">{timeLeft.minutes.toString().padStart(2, '0')}</span><span className="text-[10px] font-normal uppercase">Min</span></div>
                        <span>:</span>
                        <div className="flex flex-col items-center"><span className="leading-none">{timeLeft.seconds.toString().padStart(2, '0')}</span><span className="text-[10px] font-normal uppercase">Seg</span></div>
                      </div>
                    </div>
                  ) : subasta.estado === 'proxima' ? (
                    <div>
                      <div className="text-sm font-medium text-blue-100 mb-1 uppercase tracking-wider">Apertura</div>
                      <div className="font-bold text-lg">{formatDate(subasta.fechaInicio || subasta.fechaSubasta)}</div>
                    </div>
                  ) : (
                    <div className="font-bold text-lg uppercase tracking-wider">Subasta Finalizada</div>
                  )}
                </div>
                
                <CardContent className="p-6">
                  <div className="mb-6">
                    <div className="text-sm text-slate-500 font-medium uppercase tracking-wider mb-1">
                      {subasta.ofertaActual ? 'Oferta Actual' : 'Precio Base'}
                    </div>
                    <div className="text-4xl font-bold text-slate-900">
                      {formatCurrency(subasta.ofertaActual || subasta.baseSubasta, subasta.moneda)}
                    </div>
                  </div>

                  <div className="space-y-3 mb-6">
                    {subasta.incrementoMinimo && (
                      <div className="flex justify-between text-sm border-b border-slate-100 pb-2">
                        <span className="text-slate-500">Incremento mínimo</span>
                        <span className="font-medium text-slate-900">{formatCurrency(subasta.incrementoMinimo, subasta.moneda)}</span>
                      </div>
                    )}
                    {subasta.garantia && (
                      <div className="flex justify-between text-sm border-b border-slate-100 pb-2">
                        <span className="text-slate-500">Garantía requerida</span>
                        <span className="font-medium text-slate-900">{formatCurrency(subasta.garantia, subasta.moneda)}</span>
                      </div>
                    )}
                  </div>

                  {subasta.linkOriginal && (
                    <Button className="w-full bg-blue-600 hover:bg-blue-700 h-12 text-lg mb-3" asChild>
                      <a href={subasta.linkOriginal} target="_blank" rel="noopener noreferrer">
                        {subasta.estado === 'en_curso' ? 'Ofertar Ahora' : 'Ver en Portal Oficial'}
                        <ExternalLink className="w-5 h-5 ml-2" />
                      </a>
                    </Button>
                  )}
                  
                  <div className="flex items-center justify-center gap-2 text-xs text-slate-500">
                    <ShieldCheck className="w-4 h-4 text-green-600" />
                    Transacción segura vía {subasta.fuente}
                  </div>
                </CardContent>
              </Card>

              {/* Bid History */}
              {subasta.ofertas && subasta.ofertas.length > 0 && (
                <Card className="border-slate-200 shadow-sm">
                  <CardHeader className="pb-3 border-b border-slate-100 bg-slate-50/50">
                    <CardTitle className="flex items-center gap-2 text-base">
                      <History className="w-4 h-4 text-slate-500" />
                      Historial de Pujas
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="pt-4 p-0">
                    <div className="divide-y divide-slate-100">
                      {subasta.ofertas.map((oferta, index) => (
                        <div key={oferta.id} className={`p-4 flex justify-between items-center ${index === 0 ? 'bg-blue-50/50' : ''}`}>
                          <div>
                            <div className="font-medium text-slate-900">{oferta.usuario}</div>
                            <div className="text-xs text-slate-500">{new Date(oferta.fecha).toLocaleString('es-AR')}</div>
                          </div>
                          <div className={`font-bold ${index === 0 ? 'text-blue-700' : 'text-slate-700'}`}>
                            {formatCurrency(oferta.monto, subasta.moneda)}
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Martillero Info */}
              <Card className="border-slate-200 shadow-sm">
                <CardHeader className="pb-3 border-b border-slate-100 bg-slate-50/50">
                  <CardTitle className="flex items-center gap-2 text-base">
                    <User className="w-4 h-4 text-slate-500" />
                    Contacto Oficial
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-4 space-y-3">
                  <div className="font-medium text-slate-900">{subasta.martillero.nombre}</div>
                  <div className="text-xs text-slate-500 uppercase tracking-wider">Martillero / Responsable</div>
                  
                  {subasta.martillero.telefono && (
                    <a href={`tel:${subasta.martillero.telefono}`} className="flex items-center gap-3 text-sm text-slate-600 hover:text-blue-600 transition-colors mt-2">
                      <Search className="w-4 h-4" />
                      {subasta.martillero.telefono}
                    </a>
                  )}
                </CardContent>
              </Card>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

