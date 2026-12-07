import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environmen';

import { ReporteIngresosModel } from '../models/reporte-ingresos.model';

@Injectable({
  providedIn: 'root'
})
export class ReporteServices {

  private apiUrl = `${environment.apiUrl}/reportes`;

  constructor(private http: HttpClient) {}

  // REPORTE DE INGRESOS POR VETERINARIO
  obtenerIngresosVeterinarios(
    inicio: string,
    fin: string
  ): Observable<ReporteIngresosModel> {

    const params = new HttpParams()
      .set('inicio', inicio)
      .set('fin', fin);

    return this.http.get<ReporteIngresosModel>(
      `${this.apiUrl}/ingresos-veterinarios`,
      { params }
    );
  }

  // AGENDA DIARIA
  obtenerAgendaDiaria(fecha?: string): Observable<any> {

    let params = new HttpParams();

    if (fecha) {
      params = params.set('fecha', fecha);
    }

    return this.http.get<any>(
      `${this.apiUrl}/agenda-diaria`,
      { params }
    );
  }
}
