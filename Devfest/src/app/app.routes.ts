import { Routes } from '@angular/router';
import { InicioComponent } from './components/inicio/inicio.component';
import { PonentesComponent } from './components/ponentes/ponentes.component';
import { Conferencia1Component } from './components/conferencias/conferencia-1/conferencia-1.component';
import { Conferencia2Component } from './components/conferencias/conferencia-2/conferencia-2.component';
import { Conferencia3Component } from './components/conferencias/conferencia-3/conferencia-3.component';
import { GaleriaComponent } from './components/galeria/galeria.component';

const sufijo = ' | DevFest Bogotá 2026';

export const routes: Routes = [
  { path: '', component: InicioComponent, title: 'Inicio' + sufijo },
  { path: 'conferencia-1', component: Conferencia1Component, title: 'Conferencia 1' + sufijo },
  { path: 'conferencia-2', component: Conferencia2Component, title: 'Conferencia 2' + sufijo },
  { path: 'conferencia-3', component: Conferencia3Component, title: 'Conferencia 3' + sufijo },
  { path: 'ponentes', component: PonentesComponent, title: 'Ponentes' + sufijo },
  { path: 'galeria', component: GaleriaComponent, title: 'Galería' + sufijo },
  { path: '**', redirectTo: '' },
];
