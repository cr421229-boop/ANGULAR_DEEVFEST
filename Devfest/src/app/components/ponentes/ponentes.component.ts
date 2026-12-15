import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CONFERENCIAS } from '../conferencias/conferencias.datos';

@Component({
  selector: 'app-ponentes',
  imports: [RouterLink],
  templateUrl: './ponentes.component.html',
  styleUrl: './ponentes.component.css',
})
export class PonentesComponent {
  protected readonly conferencias = CONFERENCIAS;
  /** Números de conferencia cuya foto remota no pudo cargarse. */
  protected readonly sinFoto = signal<number[]>([]);

  protected marcarSinFoto(n: number): void {
    this.sinFoto.update((l) => [...l, n]);
  }

  protected iniciales(nombre: string): string {
    return nombre.split(' ').slice(0, 2).map((p) => p[0]).join('');
  }
}
