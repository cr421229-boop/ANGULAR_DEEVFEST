import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CONFERENCIAS } from '../conferencias/conferencias.datos';

@Component({
  selector: 'app-inicio',
  imports: [RouterLink],
  templateUrl: './inicio.component.html',
  styleUrl: './inicio.component.css',
})
export class InicioComponent {
  protected readonly conferencias = CONFERENCIAS;
}
