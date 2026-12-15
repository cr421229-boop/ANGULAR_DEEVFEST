import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  protected menuAbierto = false;

  protected readonly enlaces = [
    { ruta: '/', texto: 'Inicio', exacto: true },
    { ruta: '/conferencia-1', texto: 'Conferencia 1', exacto: false },
    { ruta: '/conferencia-2', texto: 'Conferencia 2', exacto: false },
    { ruta: '/conferencia-3', texto: 'Conferencia 3', exacto: false },
    { ruta: '/ponentes', texto: 'Ponentes', exacto: false },
    { ruta: '/galeria', texto: 'Galería', exacto: false },
  ];

  protected alternarMenu(): void {
    this.menuAbierto = !this.menuAbierto;
  }

  protected cerrarMenu(): void {
    this.menuAbierto = false;
  }
}
