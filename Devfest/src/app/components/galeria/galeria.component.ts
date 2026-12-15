import { Component, ElementRef, inject, input, signal, viewChild } from '@angular/core';
import { ItemMedio } from '../../models/medio.model';
import { GaleriaService } from '../../services/galeria.service';
import { CONFERENCIAS } from '../conferencias/conferencias.datos';

@Component({
  selector: 'app-galeria',
  templateUrl: './galeria.component.html',
  styleUrl: './galeria.component.css',
})
export class GaleriaComponent {
  private readonly servicio = inject(GaleriaService);

  /** Si se indica un número, la galería muestra solo esa conferencia (se usa dentro de cada conferencia). */
  readonly conferencia = input<number | null>(null);

  protected readonly filtro = signal<number>(0); // 0 = todas
  protected readonly opciones = [
    { valor: 0, texto: 'Todas' },
    { valor: 1, texto: 'Conferencia 1' },
    { valor: 2, texto: 'Conferencia 2' },
    { valor: 3, texto: 'Conferencia 3' },
  ];

  protected readonly visor = viewChild<ElementRef<HTMLDialogElement>>('visor');
  protected readonly fotoAbierta = signal<ItemMedio | null>(null);
  private listaAbierta: ItemMedio[] = [];

  protected get numeros(): number[] {
    const fija = this.conferencia();
    if (fija) return [fija];
    return this.filtro() === 0 ? [1, 2, 3] : [this.filtro()];
  }

  protected titulo(n: number): string {
    return CONFERENCIAS[n - 1].titulo;
  }
  protected fotos(n: number): ItemMedio[] {
    return this.servicio.fotos(n);
  }
  protected videos(n: number): ItemMedio[] {
    return this.servicio.videos(n);
  }

  protected abrir(foto: ItemMedio): void {
    this.listaAbierta = this.servicio.fotos(foto.conferencia).filter((f) => f.estado() === 'listo');
    this.fotoAbierta.set(foto);
    this.visor()?.nativeElement.showModal();
  }

  protected mover(paso: number): void {
    const actual = this.fotoAbierta();
    if (!actual || this.listaAbierta.length === 0) return;
    const i = this.listaAbierta.indexOf(actual);
    const total = this.listaAbierta.length;
    this.fotoAbierta.set(this.listaAbierta[(i + paso + total) % total]);
  }

  protected cerrar(): void {
    this.visor()?.nativeElement.close();
  }

  protected alCerrar(): void {
    this.fotoAbierta.set(null);
  }

  protected teclas(e: KeyboardEvent): void {
    if (e.key === 'ArrowLeft') this.mover(-1);
    if (e.key === 'ArrowRight') this.mover(1);
  }

  protected clicFondo(e: MouseEvent): void {
    if (e.target === this.visor()?.nativeElement) this.cerrar();
  }
}
