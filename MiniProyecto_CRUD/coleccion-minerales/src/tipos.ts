export type SistemaCristalino =
  | "cúbico"
  | "tetragonal"
  | "ortorrómbico"
  | "hexagonal"
  | "trigonal"
  | "monoclínico"
  | "triclínico";

export interface Ejemplar {
  id: number;
  nombre: string;
  formula: string;
  localidad: string;
  sistema: SistemaCristalino;
  dureza: number;
  pesoGramos: number;
  recogidoEnCampo: boolean;
  genesis: string;
}

export type NuevoEjemplar = Omit<Ejemplar, "id">;

export type ErroresForm = Partial<Record<keyof NuevoEjemplar, string>>;

export const SISTEMAS: SistemaCristalino[] = [
  "cúbico",
  "tetragonal",
  "ortorrómbico",
  "hexagonal",
  "trigonal",
  "monoclínico",
  "triclínico",
];

export const LOCALIDADES: string[] = [
  "Mina de la Raja (Sierra de Lújar)",
  "El Hoyazo (Níjar)",
  "Barranco del Jaroso (Sierra Almagrera)",
  "Karst en yesos de Sorbas",
  "Rodalquilar (Níjar)",
  "Minas de Gádor (Berja)",
  "Micaesquistos de Sierra Nevada",
  "Cabo de Gata",
  "Otra",
];
