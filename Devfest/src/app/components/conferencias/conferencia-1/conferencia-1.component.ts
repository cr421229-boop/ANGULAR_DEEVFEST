import { Component } from '@angular/core';
import { ConferenciaDetalleComponent } from '../conferencia-detalle/conferencia-detalle.component';
import { CONFERENCIA_1 } from './conferencia-1.datos';

@Component({
  selector: 'app-conferencia-1',
  imports: [ConferenciaDetalleComponent],
  templateUrl: './conferencia-1.component.html',
  styleUrl: './conferencia-1.component.css',
})
export class Conferencia1Component {
  protected readonly datos = CONFERENCIA_1;
}
