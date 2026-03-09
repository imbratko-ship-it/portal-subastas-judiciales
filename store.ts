import { Subasta } from "../types.js";

const mockData: Subasta[] = [
  {
    id: "CSJN-45892-2023",
    provincia: "CABA",
    fuente: "CSJN - Subastas Electrónicas Judiciales",
    origen: "Judicial",
    linkOriginal: "https://subastaselectronicasjudiciales.csjn.gov.ar/",
    tipo: "inmueble",
    estado: "en_curso",
    juzgado: "Juzgado Nacional de Primera Instancia en lo Comercial N° 15",
    expediente: "COM 45892/2023",
    martillero: {
      nombre: "GARCIA, MARIA LAURA",
      telefono: "11-4567-8901",
      email: "mlgarcia@martilleros.com.ar"
    },
    fechaInicio: "2026-03-01T10:00:00Z",
    fechaFin: "2026-03-15T10:00:00Z",
    lugarSubasta: "Portal Electrónico CSJN",
    baseSubasta: 45000000,
    ofertaActual: 48500000,
    moneda: "ARS",
    garantia: 2250000,
    incrementoMinimo: 500000,
    imagenes: [
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1502672260266-1c1e5240980c?auto=format&fit=crop&q=80&w=800"
    ],
    ofertas: [
      { id: "o1", monto: 48500000, fecha: "2026-03-08T14:30:00Z", usuario: "Usuario ***89" },
      { id: "o2", monto: 48000000, fecha: "2026-03-07T09:15:00Z", usuario: "Usuario ***12" },
      { id: "o3", monto: 47500000, fecha: "2026-03-05T16:45:00Z", usuario: "Usuario ***89" }
    ],
    observaciones: "Departamento de 3 ambientes al frente con balcón. Superficie total 75m2. Excelente estado.",
    deudasImpuestos: "Expensas: $150.000. ABL: $45.000.",
    localidad: "Caballito",
    departamento: "Comuna 6",
    descripcion: "Departamento 3 ambientes en Caballito",
    categoria: "departamento",
    direccion: "Av. Rivadavia 5400, Piso 4, Dpto B",
    createdAt: "2026-02-20T00:00:00Z",
    updatedAt: "2026-03-09T00:00:00Z"
  },
  {
    id: "SCBA-112233",
    provincia: "Buenos Aires",
    fuente: "SCBA - Portal de Subastas Electrónicas",
    origen: "Judicial",
    linkOriginal: "https://subastas.scba.gov.ar/",
    tipo: "vehiculo",
    estado: "proxima",
    juzgado: "Juzgado Civil y Comercial N° 3 - La Plata",
    expediente: "LP-112233-2022",
    martillero: {
      nombre: "PEREZ, JUAN CARLOS",
      telefono: "221-555-1234"
    },
    fechaInicio: "2026-03-20T08:00:00Z",
    fechaFin: "2026-04-03T08:00:00Z",
    lugarSubasta: "Portal Electrónico SCBA",
    baseSubasta: 8500000,
    ofertaActual: 0,
    moneda: "ARS",
    garantia: 425000,
    incrementoMinimo: 100000,
    imagenes: [
      "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&q=80&w=800"
    ],
    ofertas: [],
    observaciones: "Vehículo secuestrado en buen estado general. Sin llaves.",
    localidad: "La Plata",
    departamento: "La Plata",
    descripcion: "Toyota Corolla 1.8 XEI - 2018",
    categoria: "vehiculo",
    vehiculo: {
      marca: "TOYOTA",
      modelo: "COROLLA 1.8 XEI",
      anio: 2018,
      patente: "AC123XX",
      color: "Gris Plata"
    },
    createdAt: "2026-03-01T00:00:00Z",
    updatedAt: "2026-03-01T00:00:00Z"
  },
  {
    id: "MUNI-ROS-2026",
    provincia: "Santa Fe",
    fuente: "Portal de Subastas Administrativas",
    origen: "Administrativa",
    entidad: "Municipalidad de Rosario",
    linkOriginal: "https://www.rosario.gob.ar/web/servicios/subastas",
    tipo: "vehiculo",
    estado: "en_curso",
    martillero: {
      nombre: "DIRECCIÓN DE TRÁNSITO",
      telefono: "0800-555-MUNI"
    },
    fechaInicio: "2026-03-05T08:00:00Z",
    fechaFin: "2026-03-12T12:00:00Z",
    lugarSubasta: "Portal Electrónico Municipal",
    baseSubasta: 1200000,
    ofertaActual: 1850000,
    moneda: "ARS",
    garantia: 100000,
    incrementoMinimo: 50000,
    imagenes: [
      "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&q=80&w=800"
    ],
    ofertas: [
      { id: "o1", monto: 1850000, fecha: "2026-03-08T10:00:00Z", usuario: "Usuario ***22" },
      { id: "o2", monto: 1800000, fecha: "2026-03-07T15:20:00Z", usuario: "Usuario ***55" }
    ],
    observaciones: "Motocicleta retenida en corralón municipal. Se entrega con documentación para inscripción inicial.",
    localidad: "Rosario",
    departamento: "Rosario",
    descripcion: "Honda CG 150 Titan - 2019",
    categoria: "motocicleta",
    vehiculo: {
      marca: "HONDA",
      modelo: "CG 150 TITAN",
      anio: 2019,
      patente: "A098XYZ",
      color: "Rojo"
    },
    createdAt: "2026-03-01T00:00:00Z",
    updatedAt: "2026-03-09T00:00:00Z"
  },
  {
    id: "SUB-16548-138590-2020",
    provincia: "Misiones",
    fuente: "Boletín Oficial Misiones",
    origen: "Judicial",
    numeroBoletin: 16548,
    fechaBoletin: "2026-03-05",
    tipo: "vehiculo",
    estado: "proxima",
    juzgado: "Juzgado de Primera Instancia en lo Laboral N° 1 - Oberá",
    expediente: "EX-138590/2020 bis3/24",
    acreedor: "RODRÍGUEZ CRISTIAN JAVIER",
    deudor: "CAPITAL DEL MONTE S.A.",
    martillero: {
      nombre: "Ricardo Héctor Jaque",
      telefono: "3755-698444",
      email: ""
    },
    fechaSubasta: "2026-03-17",
    horaSubasta: "10:30",
    lugarSubasta: "Estrados del Juzgado, calle Rivadavia 1.142, Oberá",
    baseSubasta: undefined,
    moneda: "ARS",
    imagenes: [
      "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=800"
    ],
    observaciones: "SIN BASE, AL CONTADO, AL MEJOR POSTOR. El remate se efectuará por intermedio del Martillero.",
    deudasImpuestos: "Las deudas quedarán a cargo del comprador y se encuentran acreditadas en el expediente.",
    localidad: "Oberá",
    departamento: "Oberá",
    descripcion: "Automotor Mercedes Benz 835 - OF-1418, tipo Transporte de Pasajeros",
    categoria: "vehiculo",
    vehiculo: {
      marca: "MERCEDES BENZ",
      modelo: "835 - OF-1418",
      anio: 2014,
      patente: "NWJ907",
      chasis: "9BM384067EB913865",
      motor: "904968U1061229",
      kilometraje: 0,
      color: "",
      combustible: "Diesel"
    },
    createdAt: "2026-03-05T00:00:00Z",
    updatedAt: "2026-03-05T00:00:00Z"
  }
];

// In-memory store for now
let subastas: Subasta[] = [...mockData];

export function getSubastas(): Subasta[] {
  return subastas;
}

export function setSubastas(newSubastas: Subasta[]) {
  subastas = newSubastas;
}

export function addOrUpdateSubastas(nuevas: Subasta[]) {
  const map = new Map(subastas.map(s => [s.id, s]));
  for (const s of nuevas) {
    map.set(s.id, s);
  }
  subastas = Array.from(map.values());
}
