import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { Detall } from './detall';

const peli = {
  id: 1,
  titol: 'Sinners',
  any: 2025,
  director: 'Ryan Coogler',
  sinopsi: 'Dos germans tornen al seu poble.',
  repartiment: 'Michael B. Jordan',
};

describe('Detall', () => {
  it('mostra les dades de la pel·lícula', async () => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
    const fixture = TestBed.createComponent(Detall);
    fixture.componentRef.setInput('id', '1');
    TestBed.tick();

    TestBed.inject(HttpTestingController).expectOne('/api/pelis/1').flush(peli);
    await fixture.whenStable();

    expect(fixture.nativeElement.textContent).toContain('Ryan Coogler');
  });
});
