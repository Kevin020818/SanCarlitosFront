import { TestBed } from '@angular/core/testing';
import { ReporteServices } from './reporte-services';

describe('ReporteServices', () => {
  let service: ReporteServices;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ReporteServices);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
