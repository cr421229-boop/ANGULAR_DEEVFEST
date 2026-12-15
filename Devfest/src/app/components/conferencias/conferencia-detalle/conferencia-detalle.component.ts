import { Component, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Conferencia } from '../../../models/conferencia.model';
import { GaleriaComponent } from '../../galeria/galeria.component';

interface Pestana {
  id: string;
  texto: string;
  icono: string;
}

@Component({
  selector: 'app-conferencia-detalle',
  imports: [RouterLink, GaleriaComponent],
  templateUrl: './conferencia-detalle.component.html',
  styleUrl: './conferencia-detalle.component.css',
})
export class ConferenciaDetalleComponent {
  readonly datos = input.required<Conferencia>();

  protected readonly pestanas: Pestana[] = [
    { id: 'resumen', texto: 'Resumen', icono: '¶' },
    { id: 'partes', texto: 'Partes importantes', icono: '☰' },
    { id: 'palabras', texto: 'Palabras clave', icono: 'Aa' },
    { id: 'tecnologias', texto: 'Tecnologías', icono: '</>' },
    { id: 'aprendizajes', texto: 'Aprendizajes', icono: '★' },
    { id: 'reflexion', texto: 'Conclusiones', icono: '✓' },
    { id: 'galeria', texto: 'Fotos y videos', icono: '▣' },
  ];
  protected readonly activa = signal('resumen');
  protected readonly fotoExpositor = signal(true);

  protected elegir(id: string): void {
    this.activa.set(id);
  }

  protected teclas(e: KeyboardEvent, indice: number): void {
    const total = this.pestanas.length;
    let nuevo = indice;
    if (e.key === 'ArrowRight') nuevo = (indice + 1) % total;
    else if (e.key === 'ArrowLeft') nuevo = (indice - 1 + total) % total;
    else if (e.key === 'Home') nuevo = 0;
    else if (e.key === 'End') nuevo = total - 1;
    else return;
    e.preventDefault();
    const id = this.pestanas[nuevo].id;
    this.activa.set(id);
    document.getElementById(this.idPestana(id))?.focus();
  }

  protected actual(): Pestana {
    return this.pestanas.find((p) => p.id === this.activa())!;
  }

  protected idPestana(id: string): string {
    return `pestana-${this.datos().numero}-${id}`;
  }

  protected iniciales(): string {
    return this.datos()
      .expositor.split(' ')
      .slice(0, 2)
      .map((p) => p[0])
      .join('');
  }
}
