import { Component, input } from '@angular/core';
import { Peli } from './peli';

@Component({
  selector: 'app-cartell',
  host: { '[style.--to]': 'peli().id * 47', 'aria-hidden': 'true' },
  template: `{{ peli().titol }}
    <img src="/cartells/{{ peli().id }}.jpg" alt="" (error)="$any($event.target).hidden = true" />`,
})
export class Cartell {
  readonly peli = input.required<Peli>();
}
