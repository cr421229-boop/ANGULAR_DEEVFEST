import { Component } from '@angular/core';
import { ConferenciaDetalleComponent } from '../conferencia-detalle/conferencia-detalle.component';
import { CONFERENCIA_3 } from './conferencia-3.datos';

@Component({
  selector: 'app-conferencia-3',
  imports: [ConferenciaDetalleComponent],
  templateUrl: './conferencia-3.component.html',
  styleUrl: './conferencia-3.component.css',
})
export class Conferencia3Component {
  protected readonly datos = CONFERENCIA_3;
}
