import React from 'react';
import { Link } from 'react-router-dom';
import { Subasta } from '../types';
import { Card, CardContent, CardHeader } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Calendar, MapPin, Scale, User, Car, Home as HomeIcon, ArrowRight, Gavel, Clock, Landmark, Building2 } from 'lucide-react';

interface SubastaCardProps {
  subasta: Subasta;
  key?: string | number;
}

export function SubastaCard({ subasta }: SubastaCardProps) {
  const isInmueble = subasta.tipo === 'inmueble';
  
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
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const [timeLeft, setTimeLeft] = React.useState<string>('');

  React.useEffect(() => {
    if (!subasta.fechaFin) return;
    
    const interval = setInterval(() => {
      const now = new Date();
      const end = new Date(subasta.fechaFin!);
      const diff = end.getTime() - now.getTime();
      
      if (diff <= 0) {
        setTimeLeft('Finalizada');
        clearInterval(interval);
      } else {
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);
        setTimeLeft(`${days}d ${hours}h ${minutes}m ${seconds}s`);
      }
    }, 1000);
    
    return () => clearInterval(interval);
  }, [subasta.fechaFin]);

  const getTitle = () => {
    if (isInmueble) return `Inmueble en ${subasta.localidad}`;
    if (subasta.categoria === 'vehiculo' && subasta.vehiculo) {
      return `${subasta.vehiculo.marca} ${subasta.vehiculo.modelo} (${subasta.vehiculo.anio})`;
    }
    return subasta.descripcion || 'Bien Mueble';
  };

  const getStatusBadge = () => {
    switch (subasta.estado) {
      case 'en_curso':
        return <Badge className="bg-green-600 hover:bg-green-700 text-white"><Clock className="w-3 h-3 mr-1" /> En Curso</Badge>;
      case 'proxima':
        return <Badge className="bg-blue-600 hover:bg-blue-700 text-white"><Calendar className="w-3 h-3 mr-1" /> Próxima</Badge>;
      case 'finalizada':
        return <Badge variant="secondary"><Gavel className="w-3 h-3 mr-1" /> Finalizada</Badge>;
      case 'suspendida':
        return <Badge variant="destructive">Suspendida</Badge>;
      default:
        return null;
    }
  };

  const imageUrls = subasta.imagenes || [];
  const mainImageUrl = imageUrls.length > 0 ? imageUrls[0] : null;

  return (
    <Card className="hover:shadow-lg transition-all duration-300 border-slate-200 overflow-hidden group flex flex-col h-full">
      {mainImageUrl && (
        <div className="relative h-48 overflow-hidden">
          <img 
            src={mainImageUrl} 
            alt={getTitle()} 
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            referrerPolicy="no-referrer"
          />
          {imageUrls.length > 1 && (
            <div className="absolute bottom-2 right-2 bg-black/60 text-white text-xs px-2 py-1 rounded">
              +{imageUrls.length - 1} fotos
            </div>
          )}
          <div className="absolute top-3 left-3 flex flex-col gap-2">
            {getStatusBadge()}
            <Badge className={`w-fit ${subasta.origen === 'Judicial' ? 'bg-slate-900' : 'bg-purple-700'} text-white border-none`}>
              {subasta.origen === 'Judicial' ? <Scale className="w-3 h-3 mr-1" /> : <Building2 className="w-3 h-3 mr-1" />}
              {subasta.origen}
            </Badge>
          </div>
        </div>
      )}
      
      <CardHeader className={`pb-3 bg-white flex-1 ${!mainImageUrl ? 'pt-6' : ''}`}>
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <Badge variant="outline" className="text-xs bg-slate-50 text-slate-600 border-slate-200">
                <Landmark className="w-3 h-3 mr-1" /> {subasta.provincia}
              </Badge>
              <Badge variant="outline" className="text-xs bg-slate-50 text-slate-600 border-slate-200">
                {isInmueble ? (
                  <><HomeIcon className="w-3 h-3 mr-1" /> Inmueble</>
                ) : subasta.tipo === 'vehiculo' ? (
                  <><Car className="w-3 h-3 mr-1" /> Vehículo</>
                ) : (
                  <><Gavel className="w-3 h-3 mr-1" /> Mueble</>
                )}
              </Badge>
            </div>
            <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-700 transition-colors line-clamp-2 leading-tight">
              {getTitle()}
            </h3>
            <p className="text-slate-500 text-sm mt-2 flex items-center gap-1">
              <MapPin className="w-3 h-3" /> {subasta.localidad}, {subasta.departamento}
            </p>
          </div>
        </div>
      </CardHeader>

      <CardContent className="pt-0 bg-white flex flex-col justify-end">
        <div className="bg-slate-50 rounded-lg p-3 mb-4 border border-slate-100 flex flex-col gap-1">
          <div className="flex justify-between items-center">
            <div className="text-xs text-slate-500 uppercase tracking-wider font-semibold">
              {subasta.ofertaActual ? 'Oferta Actual' : 'Base'}
            </div>
            <div className="text-xl font-bold text-blue-700">
              {formatCurrency(subasta.ofertaActual || subasta.baseSubasta, subasta.moneda)}
            </div>
          </div>
          <div className="flex justify-between items-center text-xs text-slate-600">
            <span>Valor Total Est.</span>
            <span className="font-semibold">{formatCurrency((subasta.ofertaActual || subasta.baseSubasta || 0) * 1.25, subasta.moneda)}</span>
          </div>
        </div>

        {subasta.decreto && (
          <div className="mb-4">
            <details className="text-xs text-slate-600 bg-slate-100 p-2 rounded">
              <summary className="cursor-pointer font-semibold">Ver Decreto</summary>
              <p className="mt-2">{subasta.decreto}</p>
            </details>
          </div>
        )}

        <div className="grid grid-cols-2 gap-x-2 gap-y-2 text-xs mb-4">
          <div className="flex items-center gap-1.5 text-slate-600">
            <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <span className="truncate" title={formatDate(subasta.fechaInicio || subasta.fechaSubasta)}>
              Abre: {formatDate(subasta.fechaInicio || subasta.fechaSubasta)}
            </span>
          </div>
          {(subasta.fechaFin || subasta.horaSubasta) && (
            <div className="flex items-center gap-1.5 text-slate-600">
              <Gavel className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <span className="truncate" title={timeLeft || formatDate(subasta.fechaFin)}>
                {timeLeft ? `Cierra en: ${timeLeft}` : `Cierra: ${formatDate(subasta.fechaFin)}`}
              </span>
            </div>
          )}
        </div>
        
        <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
          <div className="text-xs text-slate-500 truncate max-w-[120px]" title={subasta.fuente}>
            {subasta.fuente}
          </div>
          <Link to={`/subasta/${subasta.id}`}>
            <Button variant="default" size="sm" className="bg-blue-600 hover:bg-blue-700 w-full sm:w-auto">
              Ver detalles
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
