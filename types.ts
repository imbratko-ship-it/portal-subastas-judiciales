export interface Vehiculo {
  marca: string;
  modelo: string;
  anio: number;
  patente?: string;
  chasis?: string;
  motor?: string;
  kilometraje?: number;
  color?: string;
  combustible?: string;
}

export interface Martillero {
  nombre: string;
  matricula?: string;
  telefono?: string;
  email?: string;
}

export interface Oferta {
  id: string;
  monto: number;
  fecha: string;
  usuario: string; // e.g., "Usuario ***45"
}

export interface Subasta {
  id: string;
  provincia: string;
  fuente: string; 
  origen: 'Judicial' | 'Administrativa' | 'Privada'; // Judicial vs Gobierno/Municipal
  linkOriginal?: string;
  numeroBoletin?: number;
  fechaBoletin?: string;
  tipo: 'mueble' | 'inmueble' | 'vehiculo' | 'otros';
  estado: 'proxima' | 'en_curso' | 'finalizada' | 'suspendida';
  juzgado?: string;
  expediente?: string;
  entidad?: string; // Para subastas administrativas (ej. "Municipalidad de Rosario")
  acreedor?: string;
  deudor?: string;
  martillero: Martillero;
  
  // Fechas
  fechaSubasta?: string; 
  horaSubasta?: string;
  fechaInicio?: string; 
  fechaFin?: string;    
  
  lugarSubasta: string; 
  
  // Valores y Bidding
  baseSubasta?: number;
  ofertaActual?: number;
  moneda: string;
  garantia?: number; // Monto requerido para participar
  incrementoMinimo?: number; // Salto mínimo entre ofertas
  ofertas?: Oferta[]; // Historial de pujas
  
  // Media
  imagenes?: string[]; // URLs de imágenes
  
  observaciones?: string;
  deudasImpuestos?: string;
  decreto?: string; // Nuevo campo para el decreto
  localidad: string;
  departamento: string;
  descripcion: string;
  categoria: string;
  vehiculo?: Vehiculo;
  caracteristicas?: string[];
  direccion?: string;
  createdAt: string;
  updatedAt: string;
}

