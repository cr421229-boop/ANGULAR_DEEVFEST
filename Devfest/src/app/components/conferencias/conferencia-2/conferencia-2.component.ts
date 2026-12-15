import { Component } from '@angular/core';
import { ConferenciaDetalleComponent } from '../conferencia-detalle/conferencia-detalle.component';
import { CONFERENCIA_2 } from './conferencia-2.datos';

@Component({
  selector: 'app-conferencia-2',
  imports: [ConferenciaDetalleComponent],
  templateUrl: './conferencia-2.component.html',
  styleUrl: './conferencia-2.component.css',
})
export class Conferencia2Component {
  protected readonly datos = CONFERENCIA_2;
}
