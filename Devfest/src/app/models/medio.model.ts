import { signal } from '@angular/core';

export type TipoMedio = 'foto' | 'video';
export type EstadoMedio = 'cargando' | 'listo' | 'falta';

export const EXTENSIONES: Record<TipoMedio, string[]> = {
  foto: ['jpg', 'jpeg', 'png', 'webp'],
  video: ['mp4', 'webm'],
};

/** Un archivo de la galería. Prueba varias extensiones y marca si no existe. */
export class ItemMedio {
  readonly indice = signal(0);
  readonly estado = signal<EstadoMedio>('cargando');

  constructor(
    readonly tipo: TipoMedio,
    readonly conferencia: number,
    readonly numero: number,
  ) {}

  get etiqueta(): string {
    return `${this.tipo === 'foto' ? 'Foto' : 'Video'} conferencia ${this.conferencia}`;
  }

  get nombre(): string {
    return `${this.etiqueta} (${String(this.numero).padStart(2, '0')})`;
  }

  get ruta(): string {
    const n = String(this.numero).padStart(2, '0');
    const ext = EXTENSIONES[this.tipo][this.indice()];
    return this.tipo === 'foto'
      ? `assets/galeria/conferencia-${this.conferencia}/foto-conferencia-${this.conferencia}-${n}.${ext}`
      : `assets/videos/conferencia-${this.conferencia}/video-conferencia-${this.conferencia}-${n}.${ext}`;
  }

  alCargar(): void {
    this.estado.set('listo');
  }

  alFallar(): void {
    if (this.indice() < EXTENSIONES[this.tipo].length - 1) {
      this.indice.update((i) => i + 1);
    } else {
      this.estado.set('falta');
    }
  }
}
