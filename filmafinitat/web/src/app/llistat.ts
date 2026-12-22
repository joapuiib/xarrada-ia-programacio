import { Component } from '@angular/core';
import { httpResource } from '@angular/common/http';
import { RouterLink } from '@angular/router';
import { Cartell } from './cartell';
import { Peli } from './peli';

@Component({
  selector: 'app-llistat',
  imports: [RouterLink, Cartell],
  templateUrl: './llistat.html',
})
export class Llistat {
  protected readonly pelis = httpResource<Peli[]>(() => '/api/pelis');
}
