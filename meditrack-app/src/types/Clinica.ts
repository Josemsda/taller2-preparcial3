export interface Clinica {
  id: number;
  nombre: string;
  ciudad: string;
  capacidad: number;
  estado: 'Operativa' | 'Mantenimiento' | 'Cerrada';
  descripcion: string;
}