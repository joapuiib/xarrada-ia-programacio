import { Routes } from '@angular/router';
import { Detall } from './detall';
import { Llistat } from './llistat';

export const routes: Routes = [
  { path: '', component: Llistat, title: 'FilmAfinitat' },
  { path: 'pelis/:id', component: Detall, title: 'FilmAfinitat' },
  { path: '**', redirectTo: '' },
];
