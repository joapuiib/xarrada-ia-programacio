import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { Llistat } from './llistat';

const peli = {
  id: 1,
  titol: 'Sinners',
  any: 2025,
  director: 'Ryan Coogler',
  sinopsi: 'Dos germans tornen al seu poble.',
  repartiment: 'Michael B. Jordan',
};

describe('Llistat', () => {
  it('mostra les dades de la pel·lícula', async () => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
    const fixture = TestBed.createComponent(Llistat);
    TestBed.tick();

    TestBed.inject(HttpTestingController).expectOne('/api/pelis').flush([peli]);
    await fixture.whenStable();

    expect(fixture.nativeElement.textContent).toContain('Ryan Coogler');
  });
});
