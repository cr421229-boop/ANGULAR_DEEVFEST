export interface Termino {
  nombre: string;
  definicion: string;
}

export interface Tecnologia {
  nombre: string;
  queEs: string;
  relacion: string;
  /** Etiqueta opcional, por ejemplo "Usada en el proyecto" o "Mencionada como alternativa". */
  etiqueta?: string;
}

export interface Bloque {
  titulo: string;
  texto: string[];
}

export interface Conferencia {
  numero: 1 | 2 | 3;
  ruta: string;
  titulo: string;
  expositor: string;
  cargo: string;
  enlace: string;
  perfil?: string;
  imagen: string;
  color: 'azul' | 'rojo' | 'verde';
  icono: string;
  tema: string;
  resumen: string[];
  partes: Bloque[];
  palabras: Termino[];
  tecnologias: Tecnologia[];
  aprendizajes: Bloque[];
  reflexion: string[];
}
