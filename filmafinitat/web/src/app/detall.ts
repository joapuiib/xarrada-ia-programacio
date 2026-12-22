import { Component, input } from '@angular/core';
import { httpResource } from '@angular/common/http';
import { RouterLink } from '@angular/router';
import { Cartell } from './cartell';
import { Peli } from './peli';

@Component({
  selector: 'app-detall',
  imports: [RouterLink, Cartell],
  templateUrl: './detall.html',
})
export class Detall {
  readonly id = input.required<string>();
  protected readonly peli = httpResource<Peli>(() => `/api/pelis/${this.id()}`);
}
