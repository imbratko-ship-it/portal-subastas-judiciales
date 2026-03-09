import { useState } from 'react';
import { useSubastas } from '../store/useSubastas';
import { SubastaCard } from '../components/SubastaCard';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Calendar as CalendarIcon, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { DayPicker } from 'react-day-picker';
import { format, isSameDay } from 'date-fns';
import { es } from 'date-fns/locale';
import "react-day-picker/style.css";

export function Calendario() {
  const { subastas, cargando } = useSubastas();
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());

  const subastasEnFecha = selectedDate 
    ? subastas.filter(s => isSameDay(new Date(s.fechaSubasta), selectedDate))
    : [];

  const fechasConSubastas = subastas.map(s => new Date(s.fechaSubasta));

  return (
    <div className="min-h-screen bg-background">
      <div className="bg-muted border-b">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center gap-4">
            <Link to="/">
              <Button variant="outline" size="sm">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Volver
              </Button>
            </Link>
            <div>
              <h1 className="text-2xl font-bold">Calendario de Subastas</h1>
              <p className="text-muted-foreground text-sm">
                Seleccioná una fecha para ver las subastas programadas
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CalendarIcon className="w-5 h-5" />
                  Calendario
                </CardTitle>
              </CardHeader>
              <CardContent className="flex justify-center">
                <DayPicker
                  mode="single"
                  selected={selectedDate}
                  onSelect={setSelectedDate}
                  locale={es}
                  modifiers={{
                    hasAuction: fechasConSubastas
                  }}
                  modifiersStyles={{
                    hasAuction: {
                      fontWeight: 'bold',
                      backgroundColor: 'var(--primary)',
                      color: 'var(--primary-foreground)',
                      borderRadius: '100%'
                    }
                  }}
                />
              </CardContent>
            </Card>
          </div>

          <div className="lg:col-span-2 space-y-6">
            <h2 className="text-xl font-semibold">
              {selectedDate ? (
                <>Subastas el {format(selectedDate, "d 'de' MMMM 'de' yyyy", { locale: es })}</>
              ) : (
                <>Seleccioná una fecha</>
              )}
            </h2>

            {cargando ? (
              <div className="text-center py-12">
                <div className="animate-spin w-8 h-8 border-3 border-primary border-t-transparent rounded-full mx-auto mb-4"></div>
                <p className="text-muted-foreground">Cargando...</p>
              </div>
            ) : subastasEnFecha.length > 0 ? (
              <div className="space-y-4">
                {subastasEnFecha.map(subasta => (
                  <SubastaCard key={subasta.id} subasta={subasta} />
                ))}
              </div>
            ) : (
              <Card className="border-dashed border-2">
                <CardContent className="flex flex-col items-center justify-center py-12">
                  <CalendarIcon className="w-12 h-12 text-muted-foreground mb-4" />
                  <p className="text-muted-foreground text-center">
                    No hay subastas programadas para esta fecha.
                  </p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
