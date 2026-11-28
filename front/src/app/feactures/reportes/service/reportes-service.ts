import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { environment } from '../../../../environments/environmen';
import { Observable } from 'rxjs';
import { Paginacion } from '../../../core/models/paginacion';
import { Reporte } from '../models/reporte';


@Service()
export class ReportesServices {

    private http = inject(HttpClient);
    private apiUrl = `${environment.apiUrl}/reportes`;

      listar(): Observable<Reporte[]> {
    return this.http.get<Reporte[]>(this.apiUrl);
  }
}
